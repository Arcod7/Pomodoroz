import React, { useContext, useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  TouchableNativeFeedback,
} from "react-native";
import colors from "../config/colors";
import { getNewId, screenWidth } from "../config/utils";
import AppPicker from "../components/AppPicker";
import { LeftPomoButton, RightPomoButton } from "../components/LRPomoButton";
import { FAB, Portal, Provider, List, Divider } from "react-native-paper";
import { readStorage, setStorage } from "../config/storageAPI";
import {
  dayDataPomos,
  getActiveItem,
  getSyncDailyData,
  pomoType,
  singlePomoData,
} from "../config/data/data";
import SK from "../config/data/storageKeys";
import SelectPomo from "./SelectPomo";
import { ThemeContext } from "../../context-store/context";
import TaskDialog from "../components/TaskDialog";
import TaskList from "../components/TaskList";
import AppHeader from "../components/AppHeader";

const separatorWidth = 0;
const itemWidth = screenWidth + separatorWidth;
export default function Home({
  data: { dailyData, setDailyData },
  preciseScroll = false,
  initialItemIndex = 0,
  currentItemState: { currentItemViewed, setCurrentItemViewed },
  drawerScrollId = 0,
  drawerScroll = false,
  drawerRef,
  storedPomoTypes,
  storedIcons,
  resetDay = false,
  foreground = false,
  isSelectPomoVisible = false,
  setSelectPomoVisible = (visible: boolean) => null,
  isMultipleSelection = false,
  selectedPomosId = [],
  endMultipleSelection = () => null,
  inPause = false,
  setInPause,
  whatIsTheCurrentPomo,
  setResetDay,
  setPreciseScroll,
}) {
  const { theme } = useContext(ThemeContext);

  const leftPomoId = currentItemViewed.id - 1;
  const rightPomoId = currentItemViewed.id + 1;

  const [selectedPomo, setSelectedPomo] = useState(dailyData[0]);
  // Task Variables
  const [taskVisible, setTaskVisible] = useState(false);
  const [tasksRefreshing, setTasksRefreshing] = useState(false);
  function TasksRefresh() {
    setTimeout(() => {
      setTasksRefreshing(true);
      setTimeout(() => {
        setTasksRefreshing(false);
      }, 1),
        1;
    });
  }

  const onViewRef = useRef(({ viewableItems, changed }) => {
    // console.log("Changed in this iteration", changed); // changed from
    // console.log("Visible items are", viewableItems); // The item you're on right now
    // console.log(viewableItems[0].index);

    if (viewableItems.length != 0) {
      setCurrentItemViewed(viewableItems[0].item);
    }
  });
  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });
  const flatListRef = useRef(null);

  const scrollTo = (index: number) =>
    flatListRef.current.scrollToIndex({ index });

  function modifyAPomoStorage(newPomo: singlePomoData) {
    readStorage(SK.pomoTypes).then((dataStored) => {
      var newPomoTypes = dataStored.map((item: singlePomoData) =>
        item.id == newPomo.id ? newPomo : item
      );
      setStorage(SK.pomoTypes, newPomoTypes).then(() => TasksRefresh());
    });
  }

  const handleAddTask = (text: string) => {
    readStorage(SK.pomoTypes).then((pomoStored) => {
      var newPomo = pomoStored.find(
        (item: singlePomoData) => item.id == currentItemViewed.pomoType.id
      );
      var newTask = {
        done: false,
        text,
        id: getNewId(newPomo.tasks),
      };
      newPomo.tasks.push(newTask);
      modifyAPomoStorage(newPomo);
      resyncDailyData();
    });
    setTaskVisible(false);
  };
  useEffect(() => {
    if (drawerScroll) {
      if (drawerScrollId == 0) {
        scrollTo(1);
        setTimeout(() => scrollTo(0), 100);
      } else {
        scrollTo(drawerScrollId);
      }
    }
  }, [drawerScroll]);

  function resyncDailyData() {
    readStorage(SK.dailyPomos).then((dailyDataStored) => {
      readStorage(SK.pomoTypes).then((pomoTypesDataStored) => {
        var newDailyData = getSyncDailyData(
          dailyDataStored,
          pomoTypesDataStored
        );
        setDailyData(newDailyData);
        setStorage(SK.dailyPomos, newDailyData);
      });
    });
  }
  const [refreshing, setRefreshing] = useState(false);
  function refreshDailyData() {
    // * See "Workers" to make this in background bcz "async" doesn't work
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 200);
  }
  useEffect(() => {
    if (foreground) {
      resyncDailyData();
    }
  }, [foreground]);

  useEffect(() => {
    if (isMultipleSelection) {
      setSelectPomoVisible(true);
    }
  }, [isMultipleSelection]);

  return (
    <Provider>
      <AppHeader
        currentItemViewed={currentItemViewed}
        drawerRef={drawerRef}
        preciseScroll={preciseScroll}
        setPreciseScroll={(preciseScroll: boolean) =>
          setPreciseScroll(preciseScroll)
        }
        inPause={inPause}
        setInPause={(inPause: boolean) => setInPause(inPause)}
        setDailyData={(newDailyData: dayDataPomos) =>
          setDailyData(newDailyData)
        }
        whatIsTheCurrentPomo={whatIsTheCurrentPomo}
        setResetDay={(newResetDay: boolean) => setResetDay(newResetDay)}
        scrollToActivePomo={() => scrollTo(getActiveItem(dailyData).id)}
      />
      <SelectPomo
        isVisible={isSelectPomoVisible}
        closeSelectPomo={() => {
          setSelectPomoVisible(false);
          endMultipleSelection();
        }}
        storedPomoTypes={storedPomoTypes}
        storedIcons={storedIcons}
        resyncDailyData={resyncDailyData}
        onSelectedPomo={(newPomoType: pomoType) => {
          if (isMultipleSelection) {
            readStorage(SK.dailyPomos).then((dailyDataStored) => {
              dailyDataStored = dailyDataStored.map((item: singlePomoData) =>
                selectedPomosId.includes(item.id)
                  ? {
                      ...item,
                      pomoType: newPomoType,
                      pomoTypeId: newPomoType.id,
                    }
                  : item
              );
              setStorage(SK.dailyPomos, dailyDataStored).then(() => {
                resyncDailyData();
                endMultipleSelection();
              });
            });
          } else {
            var newPomo = selectedPomo;
            newPomo.pomoType = newPomoType;
            newPomo.pomoTypeId = newPomoType.id;
            setCurrentItemViewed(newPomo);
            readStorage(SK.dailyPomos).then((dailyDataStored) => {
              dailyDataStored[newPomo.id] = newPomo;
              setStorage(SK.dailyPomos, dailyDataStored).then(() =>
                resyncDailyData()
              );
            });
          }
        }}
        headerHeight={
          isMultipleSelection ? 0 : selectedPomo.active ? 190 : 100 + 85
        }
      />
      <FlatList
        data={dailyData}
        keyExtractor={(item) => item.id}
        horizontal
        snapToInterval={itemWidth} //? (2 * itemWidth) / 3 normalement "itemwidth" suffit mais là yavait un bug
        decelerationRate="normal"
        bounces={false}
        disableIntervalMomentum={preciseScroll} // * True for scrolling 1 pomo at the time
        initialScrollIndex={initialItemIndex}
        ref={flatListRef}
        getItemLayout={(data, index) => ({
          length: itemWidth,
          offset: itemWidth * index,
          index,
        })}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => {
          const bigItem = item;
          item.pomoType.doneTaskNumber = item.pomoType.tasks.filter(
            (item) => item.done
          ).length;
          return (
            <View
              style={{
                width: screenWidth,
                height: "100%",
                backgroundColor: colors(theme).background,
              }}
            >
              {/*//* Pomo header */}
              <View style={{ padding: 10 }}>
                <AppPicker
                  onPress={(pomo: singlePomoData) => {
                    setSelectPomoVisible(true), setSelectedPomo(pomo);
                  }}
                  pomo={item}
                  data={{ dailyData, setDailyData }}
                  active={item.active}
                  resetDay={resetDay}
                />
              </View>
              <Divider />

              {/* // * tasks */}
              <View
                style={{
                  flex: 1,
                  backgroundColor:
                    theme == "light"
                      ? item.pomoType.backgroundColor + "28"
                      : colors(theme).background,
                }}
              >
                <TaskList
                  data={item.pomoType.tasks}
                  pomoType={bigItem.pomoType}
                  modifyAPomoStorage={(pomo: singlePomoData) => {
                    modifyAPomoStorage(pomo);
                  }}
                  onChangeText={(text) => {
                    item.text = text;
                    TasksRefresh();
                    setStorage(SK.dailyPomos, dailyData);
                  }}
                  tasksRefreshing={tasksRefreshing}
                />
                {bigItem.pomoType.doneTaskNumber > 0 && (
                  <List.Accordion
                    title={"Done (" + bigItem.pomoType.doneTaskNumber + ")"}
                    style={{
                      backgroundColor:
                        theme == "light"
                          ? bigItem.pomoType.backgroundColor + "90"
                          : colors(theme).surface(3)!,
                    }}
                    titleStyle={{
                      color:
                        theme == "light"
                          ? colors(theme).onSurface
                          : bigItem.pomoType.backgroundColor,
                      opacity: 0.7,
                      fontWeight: theme == "dark" ? "bold" : "normal",
                    }}
                  >
                    <TaskList
                      doneList
                      data={item.pomoType.tasks}
                      pomoType={bigItem.pomoType}
                      modifyAPomoStorage={(pomo: singlePomoData) => {
                        modifyAPomoStorage(pomo);
                      }}
                      onChangeText={() => {
                        TasksRefresh();
                        setStorage(SK.dailyPomos, dailyData);
                      }}
                      tasksRefreshing={tasksRefreshing}
                    />
                  </List.Accordion>
                )}
              </View>
            </View>
          );
        }}
        ItemSeparatorComponent={() => (
          <View
            style={{
              height: "100%",
              width: separatorWidth,
              backgroundColor: colors().lightGrey,
            }}
          />
        )}
        onViewableItemsChanged={onViewRef.current}
        viewabilityConfig={viewConfigRef.current}
        refreshing={refreshing}
        // onRefresh={refreshDailyData}
      />
      <TouchableNativeFeedback
        onPress={() => scrollTo(getActiveItem(dailyData).id)}
        background={TouchableNativeFeedback.Ripple(
          theme == "dark"
            ? colors(theme).primary + "30"
            : colors().black + "20",
          false
        )}
      >
        <View
          style={[
            styles.footer,
            {
              backgroundColor:
                theme == "light"
                  ? colors(theme).primary
                  : colors(theme).surface(8)!,
              elevation: 8,
            },
          ]}
        >
          <LeftPomoButton
            onPress={() => scrollTo(leftPomoId)}
            show={dailyData.find((i: singlePomoData) => i.id === leftPomoId)}
            iconName={
              dailyData.find((i: singlePomoData) => i.id === leftPomoId)
                ?.pomoType.iconName
            }
            color={
              theme == "light"
                ? colors().darkGrey
                : dailyData.find((i: singlePomoData) => i.id === leftPomoId)
                    ?.pomoType.backgroundColor + "B0"
            }
          />
          <FAB
            style={styles.addTaskButton}
            onPress={() => setTaskVisible(true)}
            icon="plus"
            color={colors(theme).secondary}
          />
          <RightPomoButton
            onPress={() => scrollTo(rightPomoId)}
            show={dailyData.find((i: singlePomoData) => i.id === rightPomoId)}
            iconName={
              dailyData.find((i: singlePomoData) => i.id === rightPomoId)
                ?.pomoType.iconName
            }
            color={
              theme == "light"
                ? colors().darkGrey
                : dailyData.find((i: singlePomoData) => i.id === rightPomoId)
                    ?.pomoType.backgroundColor + "B0"
            }
          />
        </View>
      </TouchableNativeFeedback>
      <Portal>
        <TaskDialog
          visible={taskVisible}
          close={() => setTaskVisible(false)}
          handleAction={handleAddTask}
          editedText=""
        />
      </Portal>
    </Provider>
  );
}

const styles = StyleSheet.create({
  addTaskButton: {
    backgroundColor: colors().black,
    width: 65,
    height: 65,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 100,
    bottom: 15,
    zIndex: 999,
  },
  footer: {
    width: "100%",
    height: 56,
    bottom: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 10,
  },
});
