import React, { useEffect, useState } from "react";
import { TouchableOpacity, View } from "react-native";
import { AutoDragSortableView } from "react-native-drag-sort";
import Modal from "react-native-modal";
import { FAB } from "react-native-paper";
import ModalContainer from "../components/ModalContainer";
import { PomodoroModal } from "../components/PomodoroItem";
import colors from "../config/colors";
import { createPomoDataColors } from "../config/data/data";
import SK from "../config/data/storageKeys";
import { readStorage, setStorage } from "../config/storageAPI";
import { getNewId, getRandomInt, screenWidth } from "../config/utils";
import CreateOrEditPomo from "./CreateOrEditPomo";

const parentWidth = screenWidth;
const childrenWidth = screenWidth / 3;
const childrenHeight = 170;
const itemWidth = childrenWidth - 20;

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
  onSelectedPomo: (newPomoType: object) => void;
  headerHeight: number;
}) {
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

  useEffect(() => {
    if (isVisible) {
      readStorage(SK.pomoTypes).then(dataStored => {
        setStateDataPomoTypes(dataStored);
      });
    }
  }, [isVisible]);

  return (
    <Modal
      isVisible={isVisible}
      animationOutTiming={500}
      backdropOpacity={0.2}
      onRequestClose={closeSelectPomo}
      style={{ margin: 0 }}
      useNativeDriverForBackdrop
      onSwipeComplete={closeSelectPomo}
      swipeDirection={["down"]}
      propagateSwipe
    >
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
            setEdit(false);
            setTimeout(() => resyncDailyData(), 200);
          } else {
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
          setStateDataPomoTypes(newData);
          setStorage(SK.pomoTypes, newData);
          setCreateOrEditPomoVisible(false);
        }}
        pomoName={pomoName}
        setPomoName={newName => setPomoName(newName)}
        selectedIcon={selectedIcon}
        selectedColor={selectedColor}
        handleDeleteIcon={id => {
          const newData = createPomoDataIconsState.filter(i => i.id != id);
          setCreatePomoDataIconsState(newData);
          setStorage(SK.iconsStored, newData);
        }}
        setSelectedColor={color => setSelectedColor(color)}
        setSelectedIcon={icon => setSelectedIcon(icon)}
        createPomoDataIconsState={createPomoDataIconsState}
        handleNewIcon={iconName => {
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
        }}
      />
      <View style={{ flex: 1 }}>
        <TouchableOpacity
          style={{ height: headerHeight, backgroundColor: colors().transp }}
          activeOpacity={1}
          onPressOut={closeSelectPomo}
        />
        <ModalContainer
          title="Select a Pomo"
          onClosePress={closeSelectPomo}
          doneButtonName={deletePomoMode ? "" : "Edit"}
          onDonePress={() => setDeletePomoMode(true)}
          doneButtonSecondary
        >
          <AutoDragSortableView
            dataSource={stateDataPomoTypes}
            parentWidth={parentWidth}
            childrenWidth={childrenWidth - 1}
            childrenHeight={childrenHeight}
            sortable={deletePomoMode}
            fixedItems={[0]}
            keyExtractor={item => item.id.toString()}
            renderHeaderView={<View style={{ height: 10 }} />}
            renderBottomView={<View style={{ height: 100 }} />}
            delayLongPress={150}
            onDataChange={newData => {
              setStateDataPomoTypes(newData);
              setStorage(SK.pomoTypes, newData);
            }}
            minOpacity={1}
            renderItem={(item, index, isMoved) => (
              <PomodoroModal
                deleteMode={deletePomoMode}
                handleDelete={() => {
                  setShouldBeDeleted([...shouldBeDeleted, item.id]);
                  setSomethingDeleted(true);
                }}
                handleCancelDelete={() => {
                  setShouldBeDeleted(shouldBeDeleted.filter(i => i != item.id));
                  if (shouldBeDeleted.length == 0) {
                    setSomethingDeleted(false);
                  }
                }}
                handleEdit={() => {
                  readStorage(SK.iconsStored).then(dataStored => {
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
              />
            )}
          />
          <FAB
            style={{
              alignSelf: "center",
              position: "absolute",
              bottom: 20,
              right: 20,
              backgroundColor: deletePomoMode
                ? colors().secondary
                : colors().primary,
              elevation: elevationFAB,
            }}
            icon={deletePomoMode ? "check" : "plus"}
            loading={loadingFAB}
            color={colors().white}
            onPress={() => {
              setLoadingFAB(true);
              setElevationFAB(12),
                setTimeout(() => {
                  setElevationFAB(6);
                }, 1000);
              if (deletePomoMode) {
                if (somethingDeleted) {
                  const newData = stateDataPomoTypes.filter(
                    i => !shouldBeDeleted.includes(i.id)
                  );
                  setStateDataPomoTypes(newData);
                  setStorage(SK.pomoTypes, newData).then(resyncDailyData());
                  setShouldBeDeleted([]);
                  setSomethingDeleted(false);
                }
                setTimeout(() => setDeletePomoMode(false), 5);
              } else {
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
          {/* <AppButton
            style={{
              alignSelf: "center",
              position: "absolute",
              bottom: 20,
              right: 20,
              borderRadius: 25,
            }}
            haveShadow
            activeOpacity={deletePomoMode ? 1 : 0.3}
            iconName={deletePomoMode ? "check" : "plus"}
            iconColor={colors().white}
            iconBackgroundColor={
              deletePomoMode ? colors().secondary : colors().primary
            }
            onPress={() => {
              if (deletePomoMode) {
                setDeletePomoMode(false);
                if (somethingDeleted) {
                  const newData = stateDataPomoTypes.filter(
                    i => !shouldBeDeleted.includes(i.id)
                  );
                  setStateDataPomoTypes(newData);
                  setStorage(SK.pomoTypes, newData).then(resyncDailyData());
                  setShouldBeDeleted([]);
                  setSomethingDeleted(false);
                }
              } else {
                readStorage(SK.iconsStored).then(dataStored => {
                  setCreatePomoDataIconsState(dataStored);
                  setSelectedIcon(dataStored[0]);
                });
                setPomoName("");
                setTimeout(() => setCreateOrEditPomoVisible(true), 5);
              }
            }}
          /> */}
        </ModalContainer>
      </View>
    </Modal>
  );
}
