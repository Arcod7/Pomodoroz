import React, { useEffect, useState } from "react";
import {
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
  createPomoIconSelection,
  dataPomoTypes,
} from "../config/data/data";
import { getNewId, screenWidth, shadow } from "../config/utils";
import AppText from "./AppText";
import AppTextButton from "./AppTextButton";
import Icon from "./Icon";
import { PomodoroEdit, PomodoroModal } from "./PomodoroItem";
import Modal from "react-native-modal";
import SelectableItemList from "./SelectableItemList";
import { readStorage, setStorage } from "../config/storageAPI";
import pSBC from "shade-blend-color";
import ModalContainer from "./ModalContainer";
import {
  dailyPomosSK,
  iconsStoredSK,
  pomoTypesSK,
} from "../config/data/storageKeys";

export default function AppPicker({
  pomo,
  data: { dailyData, setDailyData },
  refreshDailyData,
  active = false,
  onPomoChange,
}) {
  const [selectPomoVisible, setSelectPomoVisible] = useState(false);
  const [createPomoVisible, setCreatePomoVisible] = useState(false);
  const [selectIconVisible, setSelectIconVisible] = useState(false);

  const [selectedItem, onSelectItem] = useState(pomo.pomoType);
  const [text, setText] = React.useState("");

  const [importButtonsVisible, setImportButtonsVisible] = useState(true);
  const [selectedColor, setSelectedColor] = useState(createPomoDataColors[0]);
  const [selectedIcon, setSelectedIcon] = useState(createPomoDataIcons[0]);
  const [selectedIconInSelection, setSelectedIconInSelection] = useState(
    createPomoIconSelection[0]
  );
  const [stateDataPomoTypes, setStateDataPomoTypes] = useState(dataPomoTypes);
  const [deletePomoMode, setDeletePomoMode] = useState(false);
  const [createPomoDataIconsState, setCreatePomoDataIconsState] =
    useState(createPomoDataIcons);

  //* component will unmount
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      () => setKeyboardVisible(true)
    );
    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      () => setKeyboardVisible(false)
    );
    // console.log("keyboard", keyboardVisible);

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  // useEffect(() => {
  //   onSelectItem(pomo.pomoType);
  // }, [pomo]);

  return (
    <>
      <TouchableNativeFeedback
        onPress={() => {
          readStorage(pomoTypesSK).then(dataStored => {
            if (dataStored.length == 0) {
              dataStored = dataPomoTypes;
            }
            setStateDataPomoTypes(dataStored);
          });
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
        <ModalContainer
          title="Select a Pomo"
          onClosePress={() => {
            setDeletePomoMode(false);
            setSelectPomoVisible(false);
          }}
        >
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
                    setStorage(pomoTypesSK, newData);
                    refreshDailyData();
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
                    setStorage(dailyPomosSK, dailyData);
                    onPomoChange(newPomo);
                    refreshDailyData();
                  }}
                />
              </>
            )}
            ListHeaderComponent={() => (
              <View
                style={{
                  height: 4,
                  // alignItems: "flex-end",
                  // paddingRight: 15,
                }}
              ></View>
            )}
            ListFooterComponent={() => <View />}
            ListFooterComponentStyle={{ height: 100 }}
          />
          {deletePomoMode ? (
            <AppTextButton
              style={[
                styles.addButton,
                { height: 35, width: 80, paddingLeft: 0, paddingRight: 0 },
              ]}
              textStyle={
                styles.addButtonText
                //   {
                //   color: colors.white,
                //   fontWeight: "bold",
                //   textAlign: "center",
                //   fontSize: 20,
                //   // selfAlign: "center",
                // }
              }
              onPress={() => setDeletePomoMode(false)}
            >
              Done
            </AppTextButton>
          ) : (
            <AppTextButton
              style={styles.addButton}
              textStyle={styles.addButtonText}
              onPress={() => {
                readStorage(iconsStoredSK).then(dataStored => {
                  if (dataStored.length == 0) {
                    dataStored = createPomoDataIcons;
                  }
                  setCreatePomoDataIconsState(dataStored);
                  setSelectedIcon(dataStored[0]);
                });
                setCreatePomoVisible(true);
                setText("");
              }}
              iconName="plus"
            >
              Create a Pomo
            </AppTextButton>
          )}
        </ModalContainer>
        <Modal
          isVisible={createPomoVisible}
          backdropColor={selectedColor.content}
          backdropOpacity={0.6}
          animationIn="zoomInDown"
          animationOut="zoomOutUp"
          animationInTiming={600}
          animationOutTiming={600}
          backdropTransitionInTiming={600}
          backdropTransitionOutTiming={600}
        >
          <ModalContainer
            title="Create a Pomo"
            onClosePress={() => setCreatePomoVisible(false)}
          >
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
                    backgroundColor: pSBC(0.4, selectedColor.content),
                  },
                ]}
                theme={{ colors: { text: colors.black } }}
                left={
                  <TextInput.Icon
                    name={() => (
                      <Icon
                        name={selectedIcon.content}
                        size={70}
                        style={{
                          backgroundColor: selectedColor.content,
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

              <View
                style={[styles.containerSelectIcon, styles.containerSelect]}
                //! Was created to hide buttons when keyboard an other way that with Keyboard listner bug also bug
                // onLayout={event => {
                //   var { height } = event.nativeEvent.layout; //? can also extract x, y, width,
                //   // console.log(height);
                //   if (height < 30) {
                //     setImportButtonsVisible(false);
                //   } else {
                //     setImportButtonsVisible(true);
                //   }
                // }}
              >
                {/* <Test /> */}
                <AppText style={{ color: colors.white, marginLeft: 5 }}>
                  Icons :
                </AppText>
                <SelectableItemList
                  isIcons
                  selectedColor={selectedColor.content}
                  setState={setSelectedIcon}
                  data={createPomoDataIconsState}
                  numColumns={5}
                  itemStyle={{
                    borderRadius: 15,
                    margin: 3,
                    justifyContent: "center",
                    alignItems: "center",
                    width: "18%",
                    aspectRatio: 1 / 1,
                  }}
                  initialSelectedItem={selectedIcon}
                  handleDelete={id => {
                    const newData = createPomoDataIconsState.filter(
                      i => i.id != id
                    );
                    setCreatePomoDataIconsState(newData);
                    setStorage(iconsStoredSK, newData);
                    // refreshDailyData();
                  }}
                />
                {/* {!keyboardVisible && ( */}
                {!keyboardVisible && (
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-around",
                      backgroundColor: colors.transp,
                      position: "absolute",
                      // bottom: 15,
                      top: "83%",
                      alignSelf: "center",
                      width: "100%",
                    }}
                  >
                    <AppTextButton
                      style={[styles.importIconButton, { opacity: 0.3 }]}
                      iconName="file-outline"
                      onPress={() => {
                        console.log("import from gallery");
                      }}
                    >
                      Gallery
                    </AppTextButton>
                    <AppTextButton
                      style={styles.importIconButton}
                      iconName="file-outline"
                      onPress={() => {
                        setSelectIconVisible(true);
                      }}
                    >
                      More
                    </AppTextButton>
                  </View>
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
                  initialSelectedItem={selectedColor}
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
                      backgroundColor: selectedColor.content,
                      name: selectedIcon.content,
                    },
                    name: text,
                    tasks: [],
                  },
                ];
                setStateDataPomoTypes(newData);
                setStorage(pomoTypesSK, newData);
                setCreatePomoVisible(false);
              }}
              iconName="plus"
            >
              Create this Pomo
            </AppTextButton>
          </ModalContainer>
          <Modal isVisible={selectIconVisible}>
            <ModalContainer
              title="Select an Icon"
              onClosePress={() => setSelectIconVisible(false)}
            >
              <View
                style={{
                  flex: 1,
                  padding: 8,
                }}
              >
                <SelectableItemList
                  iconSelection
                  isIcons
                  selectedColor={selectedColor.content}
                  setState={setSelectedIconInSelection}
                  data={createPomoIconSelection}
                  numColumns={5}
                  itemStyle={{
                    borderRadius: 15,
                    margin: 3,
                    justifyContent: "center",
                    alignItems: "center",
                    width: "18%",
                    aspectRatio: 1 / 1,
                  }}
                  initialSelectedItem={selectedIconInSelection}
                />
                <AppTextButton
                  style={styles.addButton}
                  textStyle={styles.addButtonText}
                  onPress={() => {
                    const newItem = {
                      id: 0,
                      content: selectedIconInSelection.content,
                      selected: true,
                    };
                    const dataWithNewIds = new Array();
                    createPomoDataIconsState.forEach((item, id) => {
                      if (newItem.content != item.content) {
                        dataWithNewIds.push({
                          id: id + 1,
                          content: item.content,
                          selected: false,
                        });
                      }
                    });
                    const newData = [newItem, ...dataWithNewIds];

                    setCreatePomoDataIconsState(newData);
                    setStorage(iconsStoredSK, newData);
                    setSelectedIcon(newItem);
                    setSelectIconVisible(false);
                    // console.log(newData);
                    // console.log("item added :", selectedIconInSelection.content);
                  }}
                  iconName="plus"
                >
                  Add this Icon
                </AppTextButton>
              </View>
            </ModalContainer>
          </Modal>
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
    padding: 13,
  },
  containerSelect: {
    width: "100%",
    borderRadius: 15,
    marginBottom: 15,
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
  text: { flex: 1, fontSize: 24, fontWeight: "bold", color: colors.black },
  importIconButton: {
    backgroundColor: colors.primary,
  },
});
