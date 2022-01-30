import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  TouchableNativeFeedback,
  View,
  TouchableOpacity,
  Keyboard,
} from "react-native";
import { TextInput } from "react-native-paper";
import colors from "../config/colors";
import {
  createPomoDataColors,
  createPomoDataIcons,
  dailyPomosStorageKey,
  dataPomoTypes,
  pomoTypesStorageKey,
} from "../config/data";
import { getNewId, screenWidth, shadow } from "../config/utils";
import AppButton from "./AppButton";
import AppText from "./AppText";
import AppTextButton from "./AppTextButton";
import Icon from "./Icon";
import { PomodoroEdit, PomodoroModal } from "./PomodoroItem";
import Screen from "./Screen";
import Modal from "react-native-modal";
import SelectableItemList from "./SelectableItemList";
import { readStorage, setStorage } from "../config/storageAPI";
import CloseButton from "./CloseButton";
import pSBC from "shade-blend-color";

export default function AppPicker({
  pomo,
  data: { dailyData, setDailyData },
  refreshDailyData,
  active = false,
  // onSelectItem,
  //   selectedItem,
  // }: {
  //   onSelectItem: boolean;
  //   selectedItem: {
  //     icon: { name: string; backgroundColor: string };
  //     id: number;
  //     name: string;
  //   };
}) {
  const [selectPomoVisible, setSelectPomoVisible] = useState(false);
  const [createPomoVisible, setCreatePomoVisible] = useState(false);
  const [selectedItem, onSelectItem] = useState(pomo.pomoType);
  const [text, setText] = React.useState("");
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [selectedColor, setSelectedColor] = useState(
    createPomoDataColors[0].content
  );
  const [selectedIcon, setSelectedIcon] = useState(
    createPomoDataIcons[0].content
  );
  const [stateDataPomoTypes, setStateDataPomoTypes] = useState(dataPomoTypes);
  const [deletePomoMode, setDeletePomoMode] = useState(false);

  useEffect(() => {
    readStorage(pomoTypesStorageKey).then(dataStored => {
      // console.log("useEffect in App :", dataStored);
      if (dataStored.length == 0) {
        dataStored = dataPomoTypes;
        // console.log(dataStored);
      }
      setStateDataPomoTypes(dataStored);
    });
  }, []);
  //* component will unmount
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      () => setKeyboardVisible(true)
    );
    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      () => setKeyboardVisible(false)
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  useEffect(() => {
    onSelectItem(pomo.pomoType);
  }, [pomo]);

  return (
    <>
      <TouchableNativeFeedback
        onPress={() => {
          setSelectPomoVisible(true);
          // console.log(dailyData[10]);
          // console.log(pomo);
        }}
        // background={TouchableNativeFeedback.Ripple("#AA F", true)}
      >
        <View
          style={[
            styles.container,
            shadow,
            {
              backgroundColor: pSBC(0.65, pomo.pomoType.icon.backgroundColor),
              borderWidth: active ? 3 : 0,
              borderColor: colors.primary,
            },
          ]}
        >
          <PomodoroEdit
            iconName={selectedItem.icon.name}
            backgroundColor={selectedItem.icon.backgroundColor}
          />
          <AppText style={styles.text} adjustsFontSizeToFit>
            {selectedItem.name}
          </AppText>
          <Icon name="chevron-down" size={40} color={colors.darkGrey} />
        </View>
      </TouchableNativeFeedback>
      <Modal
        isVisible={selectPomoVisible}
        animationOutTiming={500}
        // swipeDirection="up"
        // onSwipeComplete={() => setModalVisible(false)}
      >
        <Screen>
          <View style={styles.modalContainer}>
            <View style={styles.header}>
              <AppText style={styles.modalTitle}>Select a Pomo</AppText>
              <CloseButton onPress={() => setSelectPomoVisible(false)} />
            </View>
            <FlatList
              data={stateDataPomoTypes}
              numColumns={3}
              keyExtractor={item => item.id.toString()}
              columnWrapperStyle={{
                justifyContent: "center",
              }}
              renderItem={({ item }) => (
                <>
                  <PomodoroModal
                    deleteMode={deletePomoMode}
                    handleDelete={() => {
                      const newData = stateDataPomoTypes.filter(
                        i => i.id != item.id
                      );
                      setStateDataPomoTypes(newData);
                      setStorage(pomoTypesStorageKey, newData);
                    }}
                    onLongPress={() => setDeletePomoMode(true)}
                    item={item}
                    onPress={() => {
                      setSelectPomoVisible(false);
                      onSelectItem(item);
                      var newPomo = pomo;
                      newPomo.pomoType = item;
                      dailyData[newPomo.id] = newPomo;
                      // const newData = dailyData;
                      // const newData = [];
                      // newData[newPomo.id] = newPomo;
                      // var newData = dailyData.map(i =>
                      //   i.id === newPomo.id
                      //     ? newPomo // { ...d, name: typeof d.name + "s hihi" }
                      //     : i
                      // );

                      setDailyData(dailyData);
                      setStorage(dailyPomosStorageKey, dailyData);
                      refreshDailyData();
                    }}
                  />
                </>
              )}
              ListHeaderComponent={() => (
                <View
                  style={{
                    height: 35,
                    alignItems: "flex-end",
                    paddingRight: 15,
                  }}
                >
                  {deletePomoMode && (
                    <AppTextButton
                      style={{ height: 30, paddingRight: 10, paddingLeft: 10 }}
                      textStyle={{
                        color: colors.white,
                        fontWeight: "bold",
                        textAlign: "center",
                        fontSize: 15,
                        // selfAlign: "center",
                      }}
                      onPress={() => setDeletePomoMode(false)}
                    >
                      Done
                    </AppTextButton>
                  )}
                </View>
              )}
              ListFooterComponent={() => <View />}
              ListFooterComponentStyle={{ height: 30 }}
            />
            <AppTextButton
              style={styles.addButton}
              textStyle={styles.addButtonText}
              onPress={() => {
                setCreatePomoVisible(true);
                setText("");
              }}
              iconName="plus"
            >
              Create a Pomo
            </AppTextButton>
          </View>
        </Screen>
        <Modal
          isVisible={createPomoVisible}
          backdropColor={selectedColor}
          backdropOpacity={0.6}
          animationIn="zoomInDown"
          animationOut="zoomOutUp"
          animationInTiming={600}
          animationOutTiming={600}
          backdropTransitionInTiming={600}
          backdropTransitionOutTiming={600}
        >
          <Screen>
            <View style={styles.modalContainer}>
              <View style={styles.header}>
                <AppText style={styles.modalTitle}>Create a Pomo</AppText>
                <CloseButton onPress={() => setCreatePomoVisible(false)} />
              </View>
              <View style={styles.containerCreatePomo}>
                {/* <View
                  style={[
                    styles.containerSelectName,
                    styles.containerSelect,
                    { backgroundColor: selectedColor },
                  ]}
                > */}
                {/* <View style={styles.createPomoTextInputContainer}> */}
                <TextInput
                  mode="outlined"
                  label="Nom"
                  placeholder="Enter un nom..."
                  value={text}
                  onChangeText={text => setText(text)}
                  selectionColor={colors.secondarySoft}
                  outlineColor={colors.transp}
                  activeOutlineColor={colors.darkerGrey}
                  autoComplete={false}
                  style={[
                    styles.containerSelect,
                    {
                      paddingLeft: 55,
                      fontSize: 20,
                      backgroundColor: pSBC(0.4, selectedColor),
                    },
                  ]}
                  theme={{ colors: { text: colors.black } }}
                  left={
                    <TextInput.Icon
                      name={() => (
                        <Icon
                          name={selectedIcon}
                          size={70}
                          style={{
                            backgroundColor: selectedColor,
                          }}
                          color={colors.black}
                        />
                      )}
                      style={{
                        marginRight: 90,
                        height: 60,
                        width: 60,
                        borderRadius: 20,
                      }}
                    />
                  }
                />
                {/* </View> */}
                {/* </View> */}

                <View
                  style={[styles.containerSelectIcon, styles.containerSelect]}
                >
                  {/* <Test /> */}
                  <AppText style={{ color: colors.white, marginLeft: 5 }}>
                    Icons :
                  </AppText>
                  <SelectableItemList
                    isIcons
                    selectedColor={selectedColor}
                    setState={setSelectedIcon}
                    data={createPomoDataIcons}
                    numColumns={5}
                    itemStyle={{
                      borderRadius: 15,
                      alignItems: "center",
                      // flex: 1,
                      // marginVertical: 4,
                      margin: 3,
                      justifyContent: "center",
                      alignItems: "center",
                      width: "18%",
                      aspectRatio: 1 / 1,
                    }}
                  />
                  {!keyboardVisible && (
                    <TouchableOpacity
                      style={{
                        zIndex: -1,
                        width: "100%",
                        height: 65,
                        backgroundColor: colors.whiteTransp,
                        justifyContent: "center",
                        alignItems: "center",
                        borderRadius: 25,
                        borderWidth: 6,
                        borderColor: colors.secondaryLight,
                        flexDirection: "row",
                      }}
                      onPress={() => {
                        console.log("ACCEDE A LA GALERIE");
                      }}
                    >
                      <Icon name="file-outline" color={colors.secondaryLight} />
                      <AppText
                        style={{
                          color: colors.secondaryLight,
                          fontWeight: "bold",
                        }}
                      >
                        Import one!
                      </AppText>
                    </TouchableOpacity>
                  )}
                </View>
                <View
                  style={[styles.containerSelectColor, styles.containerSelect]}
                >
                  <AppText style={{ color: colors.white, marginLeft: 3 }}>
                    Couleurs:
                  </AppText>
                  <SelectableItemList
                    isColors
                    setState={setSelectedColor}
                    data={createPomoDataColors}
                    itemStyle={{
                      borderRadius: 10,
                      alignItems: "center",
                      // flex: 1,
                      // marginVertical: 4,
                      margin: 3,
                      justifyContent: "center",
                      alignItems: "center",
                      width: 30,
                      height: 30,
                      // aspectRatio: 1 / 1,
                    }}
                  />
                </View>
              </View>

              <AppTextButton
                style={[
                  styles.addButton,
                  {
                    position: "relative",
                    bottom: 5,
                    marginBottom: 10,
                  },
                ]}
                textStyle={styles.addButtonText}
                onPress={() => {
                  // console.log(text);
                  // console.log(selectedIcon);
                  // console.log(selectedColor);
                  const newData = [
                    ...stateDataPomoTypes,
                    {
                      id: getNewId(stateDataPomoTypes),
                      icon: {
                        backgroundColor: selectedColor,
                        name: selectedIcon,
                      },
                      name: text,
                    },
                  ];
                  setStateDataPomoTypes(newData);
                  setStorage(pomoTypesStorageKey, newData);
                  setCreatePomoVisible(false);
                }}
                iconName="plus"
              >
                Create this Pomo
              </AppTextButton>
            </View>
          </Screen>
        </Modal>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  addButton: {
    alignSelf: "center",
    position: "absolute",
    bottom: 20,
    borderRadius: 15,
  },
  addButtonText: { fontWeight: "bold", fontSize: 20, color: colors.white },
  container: {
    // width: "80%",
    // justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    // backgroundColor: colors.darkGrey,
    flexDirection: "row",
    padding: 8,
    // marginRight: 8,
  },
  containerCreatePomo: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
  },
  containerSelect: {
    width: "100%",
    borderRadius: 15,
    marginTop: 15,
    padding: 10,
  },
  containerSelectColor: { height: 80, backgroundColor: colors.darkGrey + "50" },
  containerSelectIcon: { flex: 1, backgroundColor: colors.darkGrey + "50" },
  containerSelectName: {
    height: 70,
    alignItems: "center",
    flexDirection: "row",
    // paddingLeft: 10,
  },
  createPomoTextInputContainer: {
    flex: 1,
    height: "100%",
    justifyContent: "center",
    // paddingLeft: 5,
  },
  header: {
    width: "100%",
    height: 55,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  modalContainer: { flex: 1, backgroundColor: colors.white, borderRadius: 10 },
  modalTitle: {
    color: colors.secondary,
    fontWeight: "bold",
    fontSize: 20,
    marginLeft: 15,
  },
  text: { flex: 1, fontSize: 24, fontWeight: "bold", color: colors.black },
});
