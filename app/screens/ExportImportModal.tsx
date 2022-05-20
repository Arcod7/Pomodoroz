import React, { useContext, useEffect, useState } from "react";
import { Alert, FlatList, Text, View } from "react-native";
import { FAB, TextInput } from "react-native-paper";
import AppText from "../components/AppText";
import Modal from "react-native-modal";
import colors from "../config/colors";
import ModalContainer from "../components/ModalContainer";
import { readStorage, setStorage } from "../config/storageAPI";
import SK from "../config/data/storageKeys";
import AppButton from "../components/AppButton";
import { PomodoroImport } from "../components/PomodoroItem";
import { getNewId } from "../config/utils";
import { ThemeContext } from "../../context-store/context";

const url = "https://pomodoroz.resync.click/";

export default function ExportImportModal({
  modalVisible,
  closeModal,
  closeSettings,
}: {
  modalVisible: boolean;
  closeModal: () => void;
  closeSettings: () => void;
}) {
  const { theme, language } = useContext(ThemeContext);
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [userName, setUserName] = useState("");
  const [allSelected, setAllSelected] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [exportDisabled, setExportDisabled] = useState(false);

  useEffect(() => {
    if (data.length != 0) {
      setAllSelected(selectedItems.length == data.length);
    }
  }, [selectedItems]);

  const getPomos = async userName => {
    // console.log("Get Pomos ! :", userName);
    setLoading(true);
    try {
      const response = await fetch(
        url + "getAllFromUser.php?userName=" + userName
      );
      const json = await response.json();
      if (json.data) {
        setData(json.data);
      } else {
        setData([]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const createUser = async userName => {
    try {
      await fetch(url + "createUser.php", {
        method: "POST",
        headers: new Headers({
          "Content-Type": "application/x-www-form-urlencoded", // <-- Specifying the Content-Type
        }),
        body: "userName=" + userName,
      });
      // .then(response => response.text())
      // .then(responseText => {
      //   alert(responseText);
      // });
    } catch (error) {
      console.error(error);
    }
  };

  const isUserInDatabase = async userName => {
    try {
      const response = await fetch(
        url + "isUserInDatabase.php?userName=" + userName
      );
      const json = await response.json();
      return json.data;
    } catch (error) {
      console.error(error);
    }
  };

  const createPomo = async ({ userName, title, iconName, backgroundColor }) => {
    try {
      const response = await fetch(url + "insertPomo.php", {
        method: "POST",
        headers: new Headers({
          "Content-Type": "application/x-www-form-urlencoded", // <-- Specifying the Content-Type
        }),
        body:
          "userName=" +
          userName +
          "&title=" +
          title +
          "&iconName=" +
          iconName +
          "&backgroundColor=" +
          backgroundColor,
      });
      const json = await response.json();
      return json.data;
    } catch (error) {
      console.error(error);
    }
  };

  const createTask = async ({ pomoId, text, done }) => {
    try {
      const response = await fetch(url + "insertTask.php", {
        method: "POST",
        headers: new Headers({
          "Content-Type": "application/x-www-form-urlencoded", // <-- Specifying the Content-Type
        }),
        body: "pomoId=" + pomoId + "&text=" + text + "&done=" + done,
      });
      // .then(response => response.text())
      // .then(responseText => {
      //   alert(responseText);
      // });
    } catch (error) {
      console.error(error);
    }
  };

  const deletePomo = async ({ id, userName }) => {
    try {
      const response = await fetch(url + "deletePomo.php", {
        method: "POST",
        headers: new Headers({
          "Content-Type": "application/x-www-form-urlencoded", // <-- Specifying the Content-Type
        }),
        body: "id=" + id + "&userName=" + userName,
      });
      // .then(response => response.text())
      // .then(responseText => {
      //   alert(responseText);
      // });
    } catch (error) {
      console.error(error);
    }
  };

  const noItemsSelected = selectedItems.length < 1;

  useEffect(() => {
    readStorage(SK.userName).then(dataStored => {
      // console.log("userName stored :", dataStored);
      if (dataStored.length > 0) {
        setUserName(dataStored);
        getPomos(dataStored);
      }
    });
  }, []);
  useEffect(() => {
    var previousName = "";
    const interval = setInterval(() => {
      if (previousName != userName) {
        getPomos(userName);
      }
      previousName = userName;
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, [userName]);
  useEffect(() => {
    if (modalVisible) {
      readStorage(SK.pomoTypes).then(dataStored => {
        setExportDisabled(dataStored.length <= 1);
      });
    }
  }, [modalVisible]);

  return (
    <Modal
      isVisible={modalVisible}
      animationIn="slideInRight"
      animationOut="slideOutRight"
      animationInTiming={100}
      style={{ margin: 0 }}
      onRequestClose={closeModal}
    >
      <ModalContainer
        title={language == "french" ? "Importer" : "Import"}
        onClosePress={closeModal}
        doneButtonName={language == "french" ? "Exporter" : "Export"}
        onDonePress={() => {
          Alert.alert(
            "Attention !",
            language == "french"
              ? "Vous êtes sur le point d'exporter vos Pomos. \nIls seront sauvegardés sous le nom '" +
                  userName +
                  "'. \n Les Pomos déjà existans seront dupliqués"
              : "You are about to export your Pomos. \nThey will be saved under the name '" +
                  userName +
                  "'. \nIt will duplicates the already existing ones !",
            [
              { text: language == "french" ? "Annuler" : "Cancel" },
              {
                text: language == "french" ? "Exporter" : "Export",
                onPress: () => {
                  isUserInDatabase(userName).then(exist => {
                    if (!exist) {
                      createUser(userName);
                    }
                    readStorage(SK.pomoTypes).then(dataStored => {
                      dataStored.shift(); // Deletes the "Nothing do do" first pomo
                      var itemsProcessed = 0;
                      dataStored.forEach((item, index, array) => {
                        item.userName = userName;
                        createPomo(item).then(pomoId => {
                          item.tasks.forEach(task => {
                            createTask({ ...task, pomoId });
                          });
                          itemsProcessed++;
                          if (itemsProcessed === array.length) {
                            getPomos(userName);
                          }
                        });
                      });
                    });
                  });
                },
              },
            ],
            { cancelable: true }
          );
        }}
        doneButtonSecondary
        doneButtonDisabled={exportDisabled}
      >
        <TextInput
          label={language == "french" ? "Nom d'utilisateur" : "Username"}
          defaultValue={userName}
          mode="outlined"
          onChangeText={text => {
            setUserName(text);
            setStorage(SK.userName, text);
            setLoading(true);
          }}
          style={{
            width: "80%",
            alignSelf: "center",
            backgroundColor: colors(theme).surface(2),
            elevation: 2,
          }}
          outlineColor={colors(theme).onSurfaceMediumEmphasis}
          theme={{
            colors: {
              text: colors(theme).onSurfaceHighEmphasis,
              placeholder: colors(theme).onSurfaceMediumEmphasis,
            },
          }}
          activeOutlineColor={colors(theme).primary}
          blurOnSubmit
        />

        <View style={{ flex: 1, marginTop: 5, marginBottom: 40 }}>
          <FlatList
            data={data}
            extraData={selectedItems}
            renderItem={({ item }) => (
              <PomodoroImport
                item={item}
                onPress={
                  selectedItems.includes(item.id)
                    ? () =>
                        setSelectedItems(items =>
                          items.filter(i => i != item.id)
                        )
                    : () => setSelectedItems(items => [...items, item.id])
                }
                selected={selectedItems.includes(item.id)}
              />
            )}
            keyExtractor={item => item.id}
            numColumns={4}
            ListHeaderComponent={() => (
              <View
                style={{
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexDirection: "row",
                  marginBottom: 5,
                  paddingHorizontal: 15,
                }}
              >
                {!isLoading && (
                  <AppText
                    style={{
                      alignSelf: "center",
                      color:
                        data.length == 0
                          ? colors(theme).error
                          : colors(theme).onSurfaceMediumEmphasis,
                      fontSize: 14,
                    }}
                  >
                    {data.length == 0
                      ? language == "french"
                        ? "Pas de pomos pour "
                        : "No pomos found for "
                      : language == "french"
                      ? "Pomos trouvés pour "
                      : "Saved Pomos for "}
                    <Text style={{ fontStyle: "italic" }}>{userName}</Text>
                  </AppText>
                )}
                {/* <AppText>{language == "french" ? "Trier" : "Sort"}</AppText> */}
                <AppButton
                  disabled={data.length == 0 || isLoading}
                  onPress={() => {
                    if (allSelected) {
                      setSelectedItems([]);
                    } else {
                      setSelectedItems(data.map(item => item.id));
                    }
                    // setAllSelected(state => !state);
                  }}
                  iconName={
                    isLoading
                      ? "loading"
                      : allSelected
                      ? "checkbox-multiple-blank-circle"
                      : "checkbox-multiple-blank-circle-outline"
                  }
                  iconSize={40}
                  iconColor={colors(theme).onSurface}
                  nativeFeedback
                />
              </View>
            )}
            ListFooterComponent={() => (
              <View style={{ width: "100%", height: 150 }} />
            )}
            columnWrapperStyle={{ flex: 1, justifyContent: "space-around" }}
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              getPomos(userName).then(() => setRefreshing(false));
            }}
          />
        </View>
        <FAB
          label={language == "french" ? "Supprimer" : "Delete"}
          style={{
            backgroundColor: noItemsSelected
              ? colors(theme).onSurfaceDisabled
              : colors(theme).error,
            position: "absolute",
            bottom: 12,
            left: 20,
          }}
          disabled={noItemsSelected}
          onPress={() => {
            Alert.alert(
              "Attention!",
              language == "french"
                ? selectedItems.length.toString() +
                    " Pomo " +
                    (selectedItems.length > 1 ? "s seront" : "va être") +
                    " supprimé du cloud, c'est ce que vous voulez ? Pas de retour en arrière !"
                : selectedItems.length.toString() +
                    " Pomo" +
                    (selectedItems.length > 1 ? "s" : "") +
                    " will be deleted from the cloud, is that what you want ? No turning back ! ",
              [
                { text: language == "french" ? "Annuler" : "Cancel" },
                {
                  text: language == "french" ? "Supprimer" : "Delete",
                  onPress: () => {
                    var itemsProcessed = 0;
                    selectedItems.forEach((item, index, array) => {
                      deletePomo({ userName, id: item }).then(() => {
                        itemsProcessed++;
                        if (itemsProcessed === array.length) {
                          getPomos(userName);
                        }
                      });
                    });
                    setSelectedItems([]);
                  },
                  style: "destructive",
                },
              ],
              { cancelable: true }
            );
          }}
          icon="delete"
        />
        <FAB
          label={language == "french" ? "Importer" : "Import"}
          style={{
            backgroundColor: noItemsSelected
              ? colors(theme).onSurfaceDisabled
              : colors(theme).primary,
            position: "absolute",
            bottom: 12,
            right: 20,
          }}
          disabled={noItemsSelected}
          onPress={() => {
            readStorage(SK.pomoTypes).then(dataStored => {
              let newData = dataStored;
              data
                .filter(i => selectedItems.includes(i.id))
                .forEach(obj => {
                  newData = [...newData, { ...obj, id: getNewId(newData) }];
                });

              Alert.alert(
                language == "french"
                  ? selectedItems.length.toString() +
                      " Pomo" +
                      (selectedItems.length > 1 ? "s" : "") +
                      " selectionné" +
                      (selectedItems.length > 1 ? "s" : "")
                  : selectedItems.length.toString() +
                      " Pomo" +
                      (selectedItems.length > 1 ? "s" : "") +
                      " selected",
                language == "french"
                  ? "Voulez-vous " +
                      (selectedItems.length > 1 ? "les " : "l'") +
                      "importer ?"
                  : "Do you want to import " +
                      (selectedItems.length > 1 ? "them" : "it") +
                      " ?",
                [
                  {
                    text: language == "french" ? "Annuler" : "Cancel",
                    style: "cancel",
                  },
                  {
                    text: "Yeah!",
                    onPress: () => {
                      setStorage(SK.pomoTypes, newData);
                      setSelectedItems([]);
                      closeModal();
                      closeSettings();
                    },
                  },
                ],
                { cancelable: true }
              );
            });
          }}
          icon="import"
        />
      </ModalContainer>
    </Modal>
  );
}
