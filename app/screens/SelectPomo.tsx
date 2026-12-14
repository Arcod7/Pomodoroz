import React, { useContext, useEffect, useState } from "react";
import { ScrollView, TouchableOpacity, View, Modal } from "react-native";
import Sortable from "react-native-sortables";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { FAB } from "react-native-paper";
import { ThemeContext } from "../../context-store/context";
import ModalContainer from "../components/ModalContainer";
import { PomodoroModal } from "../components/PomodoroItem";
import colors from "../config/colors";
import { createPomoDataColors, pomoType } from "../config/data/data";
import SK from "../config/data/storageKeys";
import { readStorage, setStorage } from "../config/storageAPI";
import { getNewId, getRandomInt, screenWidth } from "../config/utils";
import CreateOrEditPomo from "./CreateOrEditPomo";

const parentWidth = screenWidth - 10;

export default function SelectPomo({
  isVisible = false,
  closeSelectPomo,
  storedPomoTypes,
  storedIcons,
  resyncDailyData,
  onSelectedPomo,
  headerHeight = 90,
}: {
  isVisible: boolean;
  closeSelectPomo: () => void;
  storedPomoTypes: [];
  storedIcons: [];
  resyncDailyData: () => void;
  onSelectedPomo: (newPomoType: pomoType) => void;
  headerHeight: number;
}) {
  const { theme, language } = useContext(ThemeContext);
  const [somethingDeleted, setSomethingDeleted] = useState(false);
  const [shouldBeDeleted, setShouldBeDeleted] = useState([]);
  const [deletePomoMode, setDeletePomoMode] = useState(false);
  const [edit, setEdit] = useState(false);

  const [stateDataPomoTypes, setStateDataPomoTypes] = useState(storedPomoTypes);

  const [createPomoDataIconsState, setCreatePomoDataIconsState] =
    useState(storedIcons);
  const [selectedIcon, setSelectedIcon] = useState(storedIcons[0]);
  const [selectedColor, setSelectedColor] = useState(
    createPomoDataColors[getRandomInt(createPomoDataColors.length - 1)]
  );
  const [pomoName, setPomoName] = useState("");
  const [idItemModified, setIdItemModified] = useState(0);

  const [createOrEditPomoVisible, setCreateOrEditPomoVisible] = useState(false);

  const [elevationFAB, setElevationFAB] = useState(6);
  const [loadingFAB, setLoadingFAB] = useState(false);

  const [pomosLength, setPomosLength] = useState(8);
  const [columns, setColumns] = useState(3);
  const [iconsSize, setIconSize] = useState(70);
  const [textSize, setTextSize] = useState(15);

  const [childrenWidth, setChildrenWidth] = useState(parentWidth / 5);
  const [childrenHeight, setChildrenHeight] = useState(
    childrenWidth * 2 ** 0.5
  );
  const [itemWidth, setItemWidth] = useState(childrenWidth - 5);
  const [itemHeight, setItemHeight] = useState(itemWidth * 2 ** 0.5);

  useEffect(() => {
    if (pomosLength <= 2) {
      setColumns(2);
      setIconSize(120);
      setTextSize(22);
    } else if (pomosLength <= 12) {
      setColumns(3);
      setIconSize(85);
      setTextSize(17);
    } else if (pomosLength <= 20) {
      setColumns(4);
      setIconSize(60);
      setTextSize(14);
    } else {
      setColumns(5);
      setIconSize(45);
      setTextSize(11);
    }
  }, [pomosLength]);
  useEffect(() => setChildrenWidth(parentWidth / columns), [columns]);
  useEffect(() => {
    setChildrenHeight(childrenWidth * 2 ** 0.5);
    setItemWidth(childrenWidth - (13 - 2 * columns));
  }, [childrenWidth]);
  useEffect(() => setItemHeight(itemWidth * 2 ** 0.5), [itemWidth]);

  const handleNewIcon = async iconName => {
    const newItem = {
      id: 0,
      content: iconName,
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
    setStorage(SK.iconsStored, newData);
    setSelectedIcon(newItem);
    return newData[0];
  };

  const onEndDeletePomoMode = () => {
    if (somethingDeleted) {
      setLoadingFAB(true);
      setPomosLength(length => length - shouldBeDeleted.length);
      const newData = stateDataPomoTypes.filter(
        i => !shouldBeDeleted.includes(i.id)
      );
      setStateDataPomoTypes(newData);
      setStorage(SK.pomoTypes, newData).then(resyncDailyData());
      setShouldBeDeleted([]);
      setSomethingDeleted(false);
    }
    setTimeout(() => {
      setDeletePomoMode(false);
      setLoadingFAB(false);
    }, 5);
  };

  useEffect(() => {
    if (isVisible) {
      readStorage(SK.pomoTypes).then(dataStored => {
        setPomosLength(dataStored.length);
        setStateDataPomoTypes(dataStored);
      });
    }
  }, [isVisible]);

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={closeSelectPomo}
    >
      <GestureHandlerRootView style={{ flex: 1 }}>
      <CreateOrEditPomo
        isVisible={createOrEditPomoVisible}
        closeModal={() => setCreateOrEditPomoVisible(false)}
        edit={edit}
        onCreateOrEdit={() => {
          var newData = stateDataPomoTypes;
          if (edit) {
            newData = newData.map(item =>
              item.id == idItemModified
                ? {
                    ...item,
                    iconName: selectedIcon.content,
                    backgroundColor: selectedColor.content,
                    title: pomoName,
                  }
                : item
            );

            setTimeout(() => {
              resyncDailyData();
            }, 200);
          } else {
            setPomosLength(length => length + 1);
            newData = [
              ...newData,
              {
                id: getNewId(stateDataPomoTypes),
                iconName: selectedIcon.content,
                backgroundColor: selectedColor.content,
                title: pomoName,
                tasks: [],
              },
            ];
          }
          setCreateOrEditPomoVisible(false);
          setStateDataPomoTypes(newData);
          setStorage(SK.pomoTypes, newData);
          if (edit) {
            setEdit(false);
          }
        }}
        pomoName={pomoName}
        setPomoName={newName => setPomoName(newName)}
        selectedIcon={selectedIcon}
        selectedColor={selectedColor}
        handleDeleteIcon={item => {
          if (createPomoDataIconsState.length <= 1) {
            return;
          }
          const newData = createPomoDataIconsState.filter(i => i.id != item.id);
          if (item.selected) {
            newData[0].selected = true;
          }
          setCreatePomoDataIconsState(newData);
          setStorage(SK.iconsStored, newData);
          setSelectedIcon(newData[0]);
        }}
        setSelectedColor={color => setSelectedColor(color)}
        setSelectedIcon={icon => setSelectedIcon(icon)}
        createPomoDataIconsState={createPomoDataIconsState}
        handleNewIcon={handleNewIcon}
      />
      <View style={{ flex: 1 }}>
        <TouchableOpacity
          style={{ height: headerHeight, backgroundColor: "#00000099" }}
          activeOpacity={1}
          onPressOut={closeSelectPomo}
        />
        <ModalContainer
          title={language == "french" ? "Selectionne un Pomo" : "Select a Pomo"}
          onClosePress={closeSelectPomo}
          doneButtonName={
            deletePomoMode
              ? language == "french"
                ? "Terminé"
                : "Done"
              : language == "french"
              ? "Modifier"
              : "Edit"
          }
          onDonePress={() => {
            if (deletePomoMode) {
              onEndDeletePomoMode();
            } else {
              setDeletePomoMode(true);
            }
          }}
          doneButtonSecondary
          doneButtonDisabled={false}
        >
          <View style={{ flex: 1, paddingHorizontal: 5 }}>
            <ScrollView contentContainerStyle={{ paddingTop: 18, paddingBottom: 100 }}>
            <Sortable.Grid
              data={stateDataPomoTypes}
              columns={Math.max(1, Math.round(parentWidth / childrenWidth))}
              sortEnabled={deletePomoMode}
              keyExtractor={item => item.id.toString()}
              dragActivationDelay={150}
              customHandle
              onDragEnd={({ data }) => {
                setStateDataPomoTypes(data);
                setStorage(SK.pomoTypes, data);
              }}
              renderItem={({ item }) => (
                <Sortable.Handle mode={item.id == 0 ? "fixed-order" : "draggable"}>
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
                    readStorage(SK.iconsStored).then(dataStored => {
                      setCreatePomoDataIconsState(dataStored);
                      var newIcon = dataStored.find(
                        icon => icon.content == item.iconName
                      );
                      if (!!newIcon) {
                        setSelectedIcon(newIcon);
                      } else {
                        handleNewIcon(item.iconName).then(icon =>
                          setSelectedIcon(icon)
                        );
                      }
                    });
                    setSelectedColor(
                      createPomoDataColors.find(
                        itemColor => itemColor.content == item.backgroundColor
                      )
                    );
                    setPomoName(item.title);
                    setTimeout(() => {
                      setCreateOrEditPomoVisible(true);
                      setEdit(true);
                      setIdItemModified(item.id);
                    }, 5);
                  }}
                  onLongPress={() => setDeletePomoMode(true)}
                  item={item}
                  onPress={() => {
                    onSelectedPomo(item);
                    setTimeout(() => closeSelectPomo(), 1);
                  }}
                  shouldBeDeleted={shouldBeDeleted.includes(item.id)}
                  childrenWidth={childrenWidth}
                  itemWidth={itemWidth}
                  itemHeight={itemHeight}
                  iconSize={iconsSize}
                  textSize={textSize}
                />
                </Sortable.Handle>
              )}
            />
            </ScrollView>
          </View>
          <FAB
            style={{
              alignSelf: "center",
              position: "absolute",
              bottom: 20,
              backgroundColor: deletePomoMode
                ? colors(theme).secondary
                : colors(theme).primary,
              elevation: elevationFAB,
            }}
            icon={deletePomoMode ? "check" : "plus"}
            loading={loadingFAB}
            color={colors(theme).onPrimary}
            onPress={() => {
              setElevationFAB(12),
                setTimeout(() => {
                  setElevationFAB(6);
                }, 1000);
              if (deletePomoMode) {
                onEndDeletePomoMode();
              } else {
                setLoadingFAB(true);
                // check icon when add pomo pressed
                readStorage(SK.iconsStored).then(dataStored => {
                  setCreatePomoDataIconsState(dataStored);
                  setSelectedIcon(dataStored[0]);
                });
                setPomoName("");
                setTimeout(() => setCreateOrEditPomoVisible(true), 5);
              }
              setTimeout(() => setLoadingFAB(false), 10);
            }}
          />
        </ModalContainer>
      </View>
      </GestureHandlerRootView>
    </Modal>
  );
}
