import React, { useEffect, useState } from "react";
import { Alert, FlatList, Text, View } from "react-native";
import { FAB, TextInput } from "react-native-paper";
import AppText from "../components/AppText";
import AppTextButton from "../components/AppTextButton";
import Modal from "react-native-modal";
import colors from "../config/colors";
import ModalContainer from "../components/ModalContainer";
import { readStorage, setStorage } from "../config/storageAPI";
import SK from "../config/data/storageKeys";
import AppButton from "../components/AppButton";
import { PomodoroImport } from "../components/PomodoroItem";
import { getNewId, screenWidth } from "../config/utils";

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
  const [isLoading, setLoading] = useState(true);
  const [isExportLoading, setExportLoading] = useState(true);
  const [data, setData] = useState([]);
  const [userName, setUserName] = useState("");
  const [allSelected, setAllSelected] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);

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

  return (
    <Modal
      isVisible={modalVisible}
      animationIn="slideInRight"
      animationOut="slideOutRight"
      animationInTiming={100}
      swipeDirection={["right"]}
      onSwipeComplete={() => closeModal()}
      propagateSwipe
    >
      <ModalContainer
        title={"Import - Export"}
        onClosePress={() => closeModal()}
      >
        <TextInput
          label="Username"
          value={userName}
          onChangeText={text => {
            setUserName(text);
            setStorage(SK.userName, text);
            setLoading(true);
          }}
          style={{ width: "80%", alignSelf: "center" }}
          blurOnSubmit
        />

        <View style={{ flex: 1, marginTop: 10, marginBottom: 80 }}>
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
            numColumns={3}
            ListHeaderComponent={() => (
              <View style={{ flex: 1, marginBottom: 5 }}>
                <View
                  style={{
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexDirection: "row",
                    marginBottom: 5,
                    paddingHorizontal: 10,
                  }}
                >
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
                    nativeFeedback
                  />
                  <FAB // export all of your pomodoroz ? /!\ It will duplicates the already existing ones
                    label="Export"
                    onPress={() => {
                      Alert.alert(
                        "Attention !",
                        "You are about to export your Pomos. \nThey will be saved under the name '" +
                          userName +
                          "'. \nIt will duplicates the already existing ones !",
                        [
                          { text: "Cancel" },
                          {
                            text: "Export",
                            onPress: () => {
                              setExportLoading(true);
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
                                        getPomos(userName).then(() =>
                                          setExportLoading(false)
                                        );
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
                    icon="export"
                    style={{
                      alignSelf: "flex-end",
                      backgroundColor: colors().primary,
                    }}
                    loading={isExportLoading}
                  />
                </View>
                {!isLoading && (
                  <AppText
                    style={{
                      alignSelf: "center",
                      color:
                        data.length == 0 ? colors().error : colors().softGrey,
                      fontSize: 14,
                    }}
                  >
                    {data.length == 0
                      ? "No pomos found for "
                      : "Saved Pomos for "}
                    <Text style={{ fontStyle: "italic" }}>{userName}</Text>
                  </AppText>
                )}
              </View>
            )}
            ListFooterComponent={() => (
              <View style={{ width: "100%", height: 150 }} />
            )}
            columnWrapperStyle={{ flex: 1, justifyContent: "space-around" }}
          />
        </View>
        <View
          style={{
            position: "absolute",
            bottom: 30,
            alignItems: "center",
            width: "100%",
            flexDirection: "row",
            justifyContent: "space-around",
          }}
        >
          <FAB
            label="Delete"
            style={{ backgroundColor: colors().error }}
            onPress={() => {
              Alert.alert(
                "Attention!",
                selectedItems.length.toString() +
                  " Pomo" +
                  (selectedItems.length > 1 ? "s" : "") +
                  " will be deleted from the cloud, is that what you want ? No turning back ! ",
                [
                  { text: "Cancel" },
                  {
                    text: "Delete",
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
            label="Import"
            style={{
              backgroundColor: colors().secondary,
            }}
            onPress={() => {
              if (selectedItems.length > 0) {
                readStorage(SK.pomoTypes).then(dataStored => {
                  let newData = dataStored;
                  data
                    .filter(i => selectedItems.includes(i.id))
                    .forEach(obj => {
                      newData = [...newData, { ...obj, id: getNewId(newData) }];
                    });

                  Alert.alert(
                    selectedItems.length.toString() +
                      " Pomo" +
                      (selectedItems.length > 1 ? "s" : "") +
                      " selected",
                    "Do you want to import " +
                      (selectedItems.length > 1 ? "them" : "it") +
                      " ?",
                    [
                      {
                        text: "Cancel",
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
              } else {
                Alert.alert(
                  "Impossible !",
                  "Please select at least one Pomo.",
                  [{ text: "ok" }],
                  { cancelable: true }
                );
              }
            }}
            icon="import"
          />
        </View>
      </ModalContainer>
    </Modal>
  );
}
