import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  TouchableNativeFeedback,
  View,
  Keyboard,
  Dimensions,
} from "react-native";
import { TextInput } from "react-native-paper";
import colors from "../config/colors";
import {
  createPomoDataColors,
  createPomoIconSelection,
  NothingToDoPomo,
} from "../config/data/data";
import { getNewId, getRandomInt, shadow } from "../config/utils";
import AppText from "./AppText";
import AppTextButton from "./AppTextButton";
import Icon from "./Icon";
import { PomodoroEdit, PomodoroModal } from "./PomodoroItem";
import Modal from "react-native-modal";
import SelectableItemList from "./SelectableItemList";
import { readStorage, setStorage } from "../config/storageAPI";
import pSBC from "shade-blend-color";
import ModalContainer from "./ModalContainer";
import { iconsStoredSK, pomoTypesSK } from "../config/data/storageKeys";
import { AutoDragSortableView } from "react-native-drag-sort";
import { renderRightHour } from "../config/date";

const { width } = Dimensions.get("window");
const parentWidth = width;
const childrenWidth = width / 3 - 25;
const childrenHeight = 170;

export default function AppPicker({
  pomo,
  active = false,
  onSelectedPomo,
  storedPomoTypes,
  storedIcons,
  resetDay = false,
  resyncDailyData,
}) {
  const [selectPomoVisible, setSelectPomoVisible] = useState(false);
  const [createOrModifyPomoVisible, setCreateOrModifyPomoVisible] =
    useState(false);
  const [modify, setModify] = useState(false);
  const [selectIconVisible, setSelectIconVisible] = useState(false);

  const [idItemModified, setIdItemModified] = useState(0);

  const [selectedItem, onSelectItem] = useState(pomo.pomoType);
  const [text, setText] = React.useState("");

  const [selectedColor, setSelectedColor] = useState(
    createPomoDataColors[getRandomInt(createPomoDataColors.length - 1)]
  );
  const [selectedIcon, setSelectedIcon] = useState(storedIcons[0]);
  const [selectedIconInSelection, setSelectedIconInSelection] = useState(
    createPomoIconSelection[0]
  );
  const [stateDataPomoTypes, setStateDataPomoTypes] = useState(storedPomoTypes);
  const [deletePomoMode, setDeletePomoMode] = useState(false);
  const [createPomoDataIconsState, setCreatePomoDataIconsState] =
    useState(storedIcons);

  const [somethingDeleted, setSomethingDeleted] = useState(false);
  const [shouldBeDeleted, setShouldBeDeleted] = useState([]);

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

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  useEffect(() => {
    if (resetDay) {
      onSelectItem(NothingToDoPomo);
    }
  }, [resetDay]);

  useEffect(() => {
    if (selectedItem != pomo.pomoType) {
      onSelectItem(pomo.pomoType);
    }
  }, [pomo]);

  return (
    <>
      <TouchableNativeFeedback
        onPress={() => {
          readStorage(pomoTypesSK).then(dataStored => {
            setStateDataPomoTypes(dataStored);
          });
          setShouldBeDeleted([]);
          setSelectPomoVisible(true);
        }}
      >
        <View
          style={[
            styles.container,
            shadow,
            {
              backgroundColor: pSBC(0.65, pomo.pomoType.backgroundColor),
              borderWidth: active ? 3 : 0,
              borderColor: colors.primary,
            },
          ]}
        >
          <PomodoroEdit
            iconName={selectedItem.iconName}
            backgroundColor={selectedItem.backgroundColor}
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
        onRequestClose={() => {
          setDeletePomoMode(false);
          setSelectPomoVisible(false);
        }}
      >
        <ModalContainer
          title={
            "Select Pomo " + pomo.hour + " - " + renderRightHour(pomo.hour)
          }
          onClosePress={() => {
            setDeletePomoMode(false);
            setSelectPomoVisible(false);
          }}
        >
          <View style={{ flex: 1, padding: 5 }}>
            <AutoDragSortableView
              dataSource={stateDataPomoTypes}
              parentWidth={parentWidth}
              childrenWidth={childrenWidth - 1}
              childrenHeight={childrenHeight}
              sortable={deletePomoMode}
              keyExtractor={item => item.id.toString()}
              marginChildrenRight={5}
              marginChildrenLeft={5}
              renderHeaderView={<View style={{ height: 10 }} />}
              renderBottomView={<View style={{ height: 100 }} />}
              delayLongPress={150}
              onDataChange={newData => {
                setStateDataPomoTypes(newData);
                setStorage(pomoTypesSK, newData);
              }}
              renderItem={item => (
                <PomodoroModal
                  deleteMode={deletePomoMode}
                  handleDelete={() => {
                    setShouldBeDeleted([...shouldBeDeleted, item.id]);
                    setSomethingDeleted(true);
                  }}
                  handleCancelDelete={() => {
                    setShouldBeDeleted(
                      shouldBeDeleted.filter(i => i != item.id)
                    );
                    if (shouldBeDeleted.length == 0) {
                      setSomethingDeleted(false);
                    }
                  }}
                  handleEdit={() => {
                    readStorage(iconsStoredSK).then(dataStored => {
                      setCreatePomoDataIconsState(dataStored);
                      setSelectedIcon(
                        dataStored.find(icon => icon.content == item.iconName)
                      );
                    });
                    setSelectedColor(
                      createPomoDataColors.find(
                        itemColor => itemColor.content == item.backgroundColor
                      )
                    );
                    setText(item.name);
                    setTimeout(() => {
                      setCreateOrModifyPomoVisible(true);
                      setModify(true);
                      setIdItemModified(item.id);
                    }, 5);
                  }}
                  onLongPress={() => setDeletePomoMode(true)}
                  item={item}
                  onPress={() => {
                    onSelectItem(item);
                    onSelectedPomo(item);
                    setTimeout(() => setSelectPomoVisible(false), 1);
                  }}
                  shouldBeDeleted={shouldBeDeleted.includes(item.id)}
                  width={childrenWidth}
                />
              )}
            />
          </View>
          {deletePomoMode ? (
            <AppTextButton
              style={[
                styles.addButton,
                { height: 35, width: 80, paddingLeft: 0, paddingRight: 0 },
              ]}
              textStyle={styles.addButtonText}
              onPress={() => {
                setDeletePomoMode(false);
                if (somethingDeleted) {
                  const newData = stateDataPomoTypes.filter(
                    i => !shouldBeDeleted.includes(i.id)
                  );
                  setStateDataPomoTypes(newData);
                  setStorage(pomoTypesSK, newData).then(resyncDailyData());
                  setShouldBeDeleted([]);
                  setSomethingDeleted(false);
                }
              }}
            >
              Done
            </AppTextButton>
          ) : (
            <AppTextButton
              style={styles.addButton}
              textStyle={styles.addButtonText}
              onPress={() => {
                readStorage(iconsStoredSK).then(dataStored => {
                  setCreatePomoDataIconsState(dataStored);
                  setSelectedIcon(dataStored[0]);
                });
                setText("");
                setTimeout(() => setCreateOrModifyPomoVisible(true), 5);
              }}
              iconName="plus"
            >
              Create a Pomo
            </AppTextButton>
          )}
        </ModalContainer>
        <Modal
          isVisible={createOrModifyPomoVisible}
          backdropColor={selectedColor.content}
          backdropOpacity={0.6}
          animationIn="zoomInDown"
          animationOut="zoomOutUp"
          animationInTiming={600}
          animationOutTiming={600}
          backdropTransitionInTiming={600}
          backdropTransitionOutTiming={600}
          onRequestClose={() => {
            setCreateOrModifyPomoVisible(false);
          }}
        >
          <ModalContainer
            title={modify ? "Modify this Pomo" : "Create a Pomo"}
            onClosePress={() => setCreateOrModifyPomoVisible(false)}
          >
            <View style={styles.containerCreatePomo}>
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
              >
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
                  deletableItems
                  handleDelete={id => {
                    const newData = createPomoDataIconsState.filter(
                      i => i.id != id
                    );
                    setCreatePomoDataIconsState(newData);
                    setStorage(iconsStoredSK, newData);
                  }}
                />
                {!keyboardVisible && (
                  <AppTextButton
                    style={[
                      styles.importIconButton,
                      {
                        position: "absolute",
                        bottom: 8,
                        right: 8,
                      },
                    ]}
                    iconName="file-outline"
                    onPress={() => {
                      setSelectIconVisible(true);
                    }}
                  >
                    More
                  </AppTextButton>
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
                    margin: 3,
                    justifyContent: "center",
                    alignItems: "center",
                    width: 30,
                    height: 30,
                  }}
                  initialSelectedItem={selectedColor}
                />
              </View>
              {!keyboardVisible && (
                <AppTextButton
                  style={[
                    styles.addButton,
                    {
                      position: "relative",
                      bottom: 0,
                      marginBottom: 5,
                    },
                  ]}
                  textStyle={styles.addButtonText}
                  onPress={() => {
                    var newData = stateDataPomoTypes;
                    if (modify) {
                      newData = newData.map(item =>
                        item.id == idItemModified
                          ? {
                              ...item,
                              iconName: selectedIcon.content,
                              backgroundColor: selectedColor.content,
                              name: text,
                            }
                          : item
                      );
                      setModify(false);
                      setTimeout(() => resyncDailyData(), 200);
                    } else {
                      newData = [
                        ...newData,
                        {
                          id: getNewId(stateDataPomoTypes),
                          iconName: selectedIcon.content,
                          backgroundColor: selectedColor.content,
                          name: text,
                          tasks: [],
                        },
                      ];
                    }
                    setStateDataPomoTypes(newData);
                    setStorage(pomoTypesSK, newData);
                    setCreateOrModifyPomoVisible(false);
                  }}
                  iconName={modify ? "pencil" : "plus"}
                >
                  {modify ? "Modify" : "Create this Pomo"}
                </AppTextButton>
              )}
            </View>
          </ModalContainer>
          <Modal
            isVisible={selectIconVisible}
            onRequestClose={() => {
              setSelectIconVisible(false);
            }}
          >
            <ModalContainer
              title="Select an Icon"
              onClosePress={() => setSelectIconVisible(false)}
            >
              <View style={{ flex: 1, padding: 8 }}>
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
    alignItems: "center",
    borderRadius: 10,
    flexDirection: "row",
    padding: 8,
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
  },
  createPomoTextInputContainer: {
    flex: 1,
    height: "100%",
    justifyContent: "center",
  },
  text: { flex: 1, fontSize: 24, fontWeight: "bold", color: colors.black },
  importIconButton: {
    backgroundColor: colors.primary,
  },
});
