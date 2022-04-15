import React, { useEffect, useState } from "react";
import { FlatList, View } from "react-native";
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
import { arrayEquals, screenWidth } from "../config/utils";

// const userName = "Antoine";
const url = "http://192.168.1.140:8001/";

export default function CustomModal({ modalVisible, closeModal }) {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [userName, setUserName] = useState("");
  const [title, setTitle] = React.useState("");
  const [iconName, setIconName] = React.useState("");
  const [backgroundColor, setBackgroundColor] = useState("");
  const [allSelected, setAllSelected] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);

  useEffect(() => {
    if (data.length != 0) {
      setAllSelected(selectedItems.length == data.length);
    }
  }, [selectedItems]);

  const getPomos = async userName => {
    console.log("Get Pomos ! :", userName);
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
      })
        .then(response => response.text())
        .then(responseText => {
          alert(responseText);
        });
    } catch (error) {
      console.error(error);
    }
  };

  const createPomo = async ({ userName, title, iconName, backgroundColor }) => {
    try {
      const response = await fetch(url + "insertPomos.php", {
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
      })
        .then(response => response.text())
        .then(responseText => {
          alert(responseText);
        });
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    readStorage(SK.userName).then(dataStored => {
      console.log("userName stored :", dataStored);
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
        />
        <AppTextButton
          style={{ marginHorizontal: 40, marginVertical: 10 }}
          onPress={() => {
            console.log("export");
          }}
        >
          Export your Pomos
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
          }}
        >
          <AppTextButton
            style={{ width: "75%" }}
            onPress={() => {
              console.log("import");
            }}
          >
            Import selected Pomos
          </AppTextButton>
        </View>

        {/* <View
            style={{
              flex: 1,
              width: "90%",
              padding: 15,
              justifyContent: "space-between",
            }}
          >
            <TextInput
              label="title"
              value={title}
              onChangeText={text => setTitle(text)}
            />
            <TextInput
              label="iconName"
              value={iconName}
              onChangeText={text => setIconName(text)}
            />
            <TextInput
              label="backgroundColor"
              value={backgroundColor}
              onChangeText={text => setBackgroundColor(text)}
            />
            <AppTextButton
              onPress={() => {
                createPomo({ userName, title, iconName, backgroundColor });
              }}
            >
              Create this Pomo
            </AppTextButton>
            <AppTextButton
              onPress={() => {
                getPomos(userName);
              }}
            >
              Refresh the List
            </AppTextButton>
          </View> */}
      </ModalContainer>
    </Modal>
  );
}
