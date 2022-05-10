import React, { useContext, useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  TouchableNativeFeedback,
} from "react-native";
import colors from "../config/colors";
import { deeplyClone, getNewId, screenWidth, shadow } from "../config/utils";
import AppPicker from "../components/AppPicker";
import { LeftPomoButton, RightPomoButton } from "../components/LRPomoButton";
import {
  Dialog,
  FAB,
  Portal,
  Button,
  Provider,
  List,
  Divider,
  TextInput,
} from "react-native-paper";
import { readStorage, setStorage } from "../config/storageAPI";
import { getActiveItem, getSyncDailyData } from "../config/data/data";
import AppTask from "../components/AppTask";
// import PomoHour from "../components/PomoHour";
import Icon from "../components/Icon";
import SK from "../config/data/storageKeys";
import ModalContainer from "../components/ModalContainer";
import Modal from "react-native-modal";
import SelectPomo from "./SelectPomo";
import { ThemeContext } from "../../context-store/context";

const separatorWidth = 0;
const itemWidth = screenWidth + separatorWidth;
export default function Home({
  data: { dailyData, setDailyData },
  preciseScroll = false,
  initialItemIndex = 0,
  currentItemState: { currentItemViewed, setCurrentItemViewed },
  drawerScrollId = 0,
  drawerScroll = false,
  storedPomoTypes,
  storedIcons,
  resetDay = false,
}) {
  const { theme } = useContext(ThemeContext);

  const [selectPomoVisible, setSelectPomoVisible] = useState(false);
  const [selectedPomo, setSelectedPomo] = useState(dailyData[0]);
  // Task Variables
  const [taskVisible, setTaskVisible] = useState(false);
  const [text, setText] = useState("");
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

  const scrollTo = index => flatListRef.current.scrollToIndex({ index });

  function modifyAPomoStorage(newPomo) {
    readStorage(SK.pomoTypes).then(dataStored => {
      var newPomoTypes = dataStored.map(item =>
        item.id == newPomo.id ? newPomo : item
      );
      setStorage(SK.pomoTypes, newPomoTypes);
    });
  }

  const handleAddTask = () => {
    var newTask = {
      done: false,
      text,
      id: getNewId(currentItemViewed.pomoType.tasks),
    };
    var newPomo = currentItemViewed.pomoType;
    newPomo.tasks.push(newTask);
    var newDailyData = dailyData.map(item =>
      item.pomoType.id == currentItemViewed.pomoType.id
        ? { ...item, pomoType: newPomo }
        : item
    );
    modifyAPomoStorage(newPomo);

    setStorage(SK.dailyPomos, newDailyData);
    setDailyData(newDailyData);
    setTaskVisible(false);
  };
  useEffect(() => {
    if (drawerScroll) {
      scrollTo(drawerScrollId);
    }
  }, [drawerScroll]);

  function resyncDailyData() {
    readStorage(SK.pomoTypes).then(pomoTypesDataStored => {
      var newDailyData = getSyncDailyData(dailyData, pomoTypesDataStored);
      setDailyData(newDailyData);
      setStorage(SK.dailyPomos, newDailyData);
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

  return (
    <Provider>
      <SelectPomo
        isVisible={selectPomoVisible}
        closeSelectPomo={() => setSelectPomoVisible(false)}
        storedPomoTypes={storedPomoTypes}
        storedIcons={storedIcons}
        resyncDailyData={resyncDailyData}
        onSelectedPomo={newPomoType => {
          var newPomo = selectedPomo;
          newPomo.pomoType = newPomoType;
          newPomo.pomoTypeId = newPomoType.id;
          dailyData[newPomo.id] = newPomo;
          setCurrentItemViewed(newPomo);
          setTimeout(resyncDailyData, 300);
        }}
        headerHeight={selectedPomo.active ? 190 : 100 + 85}
      />
      <FlatList
        data={dailyData}
        keyExtractor={item => item.id}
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
            item => item.done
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
                {/* <PomoHour
                    hour={item.hour}
                    onPress={() => {
                      var newTask = {
                        done: false,
                        text:
                          "New Task " + Math.random().toString(36).substr(2, 7),
                        id: getNewId(currentItemViewed.pomoType.tasks),
                      };
                      currentItemViewed.pomoType.tasks.push(newTask);
                      TasksRefresh();
                      setStorage(SK.dailyPomos, dailyData);
                    }}
                  /> */}
                <AppPicker
                  onPress={pomo => {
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
                      : colors(theme).surface(1),
                }}
              >
                <FlatList
                  data={item.pomoType.tasks}
                  keyExtractor={item => item.id}
                  refreshing={tasksRefreshing}
                  renderItem={({ item }) => {
                    return (
                      <>
                        {!item.done && (
                          <AppTask
                            color={bigItem.pomoType.backgroundColor}
                            text={item.text}
                            id={item.id}
                            handleButton={() => {
                              item.done = !item.done;
                              TasksRefresh();
                              modifyAPomoStorage(bigItem.pomoType);
                            }}
                            handleDelete={() => {
                              bigItem.pomoType.tasks =
                                bigItem.pomoType.tasks.filter(
                                  task => task.id != item.id
                                );
                              TasksRefresh();
                              modifyAPomoStorage(bigItem.pomoType);
                            }}
                            onChangeText={text => {
                              item.text = text;
                              TasksRefresh();
                              setStorage(SK.dailyPomos, dailyData);
                            }}
                          />
                        )}
                      </>
                    );
                  }}
                />
                {bigItem.pomoType.doneTaskNumber > 0 && (
                  <List.Accordion
                    title={"Done (" + bigItem.pomoType.doneTaskNumber + ")"}
                    style={{
                      backgroundColor:
                        theme == "light"
                          ? bigItem.pomoType.backgroundColor + "90"
                          : colors(theme).surface(3),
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
                    <FlatList
                      data={item.pomoType.tasks}
                      keyExtractor={item => item.id}
                      refreshing={tasksRefreshing}
                      renderItem={({ item }) => {
                        return (
                          <>
                            {item.done && (
                              <AppTask
                                color={bigItem.pomoType.backgroundColor}
                                text={item.text}
                                done
                                handleButton={() => {
                                  item.done = !item.done;
                                  TasksRefresh();
                                  modifyAPomoStorage(bigItem.pomoType);
                                }}
                                handleDelete={() => {
                                  bigItem.pomoType.tasks =
                                    bigItem.pomoType.tasks.filter(
                                      task => task.id != item.id
                                    );
                                  TasksRefresh();
                                  modifyAPomoStorage(bigItem.pomoType);
                                }}
                              />
                            )}
                          </>
                        );
                      }}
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
                  : colors(theme).surface(8),
              elevation: 8,
            },
          ]}
        >
          <LeftPomoButton
            onPress={() => {
              let newIndex = currentItemViewed.id - 1;
              setCurrentItemViewed(dailyData[newIndex]);
              scrollTo(newIndex);
            }}
            show={dailyData.find(i => i.id === currentItemViewed.id - 1)}
            iconName={
              dailyData.find(i => i.id === currentItemViewed.id - 1)?.pomoType
                .iconName
            }
            color={
              theme == "light"
                ? colors().darkGrey
                : dailyData.find(i => i.id === currentItemViewed.id - 1)
                    ?.pomoType.backgroundColor + "B0"
            }
          />
          <FAB
            style={styles.addTaskButton}
            onPress={() => {
              setText(""), setTaskVisible(true);
            }}
            icon="plus"
            color={colors(theme).secondary}
          />
          <RightPomoButton
            onPress={() => {
              let newIndex = currentItemViewed.id + 1;
              setCurrentItemViewed(dailyData[newIndex]);
              scrollTo(newIndex);
            }}
            show={dailyData.find(i => i.id === currentItemViewed.id + 1)}
            iconName={
              dailyData.find(i => i.id === currentItemViewed.id + 1)?.pomoType
                .iconName
            }
            color={
              theme == "light"
                ? colors().darkGrey
                : dailyData.find(i => i.id === currentItemViewed.id + 1)
                    ?.pomoType.backgroundColor + "B0"
            }
          />
        </View>
      </TouchableNativeFeedback>
      <Portal>
        <Dialog visible={taskVisible} onDismiss={() => setTaskVisible(false)}>
          <Dialog.Content>
            <TextInput
              autoFocus
              placeholder="New task..."
              defaultValue={text}
              maxLength={29}
              onChangeText={text => setText(text)}
              onSubmitEditing={handleAddTask}
              style={{ backgroundColor: colors().transp }}
              underlineColor={colors().transp}
              activeUnderlineColor={colors().transp}
              selectionColor={colors(theme).secondaryLight}
              // right={
              //   //? Clear text button
              //   <TextInput.Icon
              //     name={() => (
              //       <Icon
              //         name="close"
              //         size={40}
              //         color={!!text ? colors().grey : colors().transp}
              //       />
              //     )}
              //     onPress={() => setText("")}
              //   />
              // }
              // keyboardType="visible-password" //! IT FIXES A REALLY STRANGE BUG OF DUPLICATION LOL
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button
              color={colors().secondary}
              onPress={() => setTaskVisible(false)}
            >
              Cancel
            </Button>
            <Button
              color={colors().secondary}
              disabled={!!!text}
              onPress={handleAddTask}
              mode="contained"
            >
              Add
            </Button>
          </Dialog.Actions>
        </Dialog>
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
  appName: {
    alignSelf: "center",
    fontSize: 22,
  },
  currentPom: {
    flex: 1,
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
  headerContainer: {
    height: 70,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
});
