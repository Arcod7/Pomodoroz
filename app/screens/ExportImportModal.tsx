import React, { useEffect, useState } from "react";
import { Alert, FlatList, View } from "react-native";
import { TextInput } from "react-native-paper";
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
}) {
  const [isLoading, setLoading] = useState(true);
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
          }}
          style={{ width: "80%", alignSelf: "center" }}
        />
        <AppTextButton // export all of your pomodoroz ? /!\ It will duplicates the already existing ones
          onPress={() => {
            Alert.alert(
              "Attention !",
              "You are about to export your pomoz, It will duplicates the already existing ones !",
              [
                {
                  text: "Export",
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
                { text: "Annuler" },
              ],
              { cancelable: false }
            );
          }}
          iconName="export"
          textStyle={{ color: colors.white }}
          style={{ alignSelf: "flex-end", marginTop: 10, marginRight: 10 }}
        >
          Export
        </AppTextButton>

        <View style={{ height: "50%", width: "100%" }}>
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
              <View
                style={{
                  width: screenWidth - 50,
                  height: 50,
                }}
              >
                {data.length != 0 && (
                  <AppButton
                    onPress={() => {
                      if (allSelected) {
                        setSelectedItems([]);
                      } else {
                        setSelectedItems(data.map(item => item.id));
                      }
                      // setAllSelected(state => !state);
                    }}
                    iconName={
                      allSelected
                        ? "checkbox-multiple-blank-circle"
                        : "checkbox-multiple-blank-circle-outline"
                    }
                    iconSize={40}
                    roundFeedback
                  />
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
          <AppTextButton
            style={{ width: "40%" }}
            onPress={() => {
              if (selectedItems.length > 0) {
                readStorage(SK.pomoTypes).then(dataStored => {
                  let newData = dataStored;
                  data
                    .filter(i => selectedItems.includes(i.id))
                    .forEach(obj => {
                      newData = [...newData, { ...obj, id: getNewId(newData) }];
                    });
                  setStorage(SK.pomoTypes, newData);
                  setSelectedItems([]);
                  closeModal();
                  closeSettings();
                  Alert.alert(
                    "Bravo !",
                    "You just imported the selected Pomoz.",
                    [{ text: "ok" }],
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
            iconName="import"
            textStyle={{ color: colors.white }}
          >
            Import selected
          </AppTextButton>
          <AppTextButton
            style={{ width: "40%" }}
            onPress={() => {
              Alert.alert(
                "Attention !",
                "You are about to delete your pomoz stored in the cloud, no come back !",
                [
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
                  { text: "Annuler" },
                ],
                { cancelable: false }
              );
            }}
            iconName="delete"
            textStyle={{ color: colors.white }}
          >
            Delete selected
          </AppTextButton>
        </View>
      </ModalContainer>
    </Modal>
  );
}
