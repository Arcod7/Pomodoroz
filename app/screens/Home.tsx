import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  FlatList,
  TouchableNativeFeedback,
} from "react-native";
import AppText from "../components/AppText";
import Screen from "../components/Screen";
import colors from "../config/colors";
import { getNewId, screenWidth, shadow } from "../config/utils";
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
  Menu,
  TextInput,
} from "react-native-paper";
import { readStorage, setStorage } from "../config/storageAPI";
import { dailyPomosStorageKey, dataPomos, getActiveItem } from "../config/data";
import AppTask from "../components/AppTask";
import PomoHour from "../components/PomoHour";
import AppButton from "../components/AppButton";
import { currentCompareHour, renderLeftHour } from "../config/date";
import Icon from "../components/Icon";
import { set } from "react-native-reanimated";

const separatorWidth = 5;
const itemWidth = screenWidth + separatorWidth;
console.log("itemWidth", itemWidth, screenWidth);

export default function Home({ navigation, route }) {
  const { dailyData, setDailyData } = !!route.params?.data
    ? route.params.data
    : {
        dailyData: dataPomos[0].dailyPomos,
        setDailyData: () => console.log("hahahah"),
      };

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
        10;
    });
  }

  const firstItemIndex = route.params.id;
  // const firstItemIndex = dailyData.filter(item => item.active)[0].id;
  // renderLeftHour(item.hour) == currentCompareHour

  // Need to change later, "item" is the item it will scroll to

  const item = dailyData[firstItemIndex];
  const selectedItemIndex = dailyData.findIndex(i => i.id == item.id);
  const [currentItemViewed, setCurrentItemViewed] = useState(item);
  const [refreshing, setRefreshing] = useState(false);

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
  function refreshDailyData() {
    // * See "Workers" to make this in background bcz "async" doesn't work
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2);
  }
  const scrollTo = index => flatListRef.current.scrollToIndex({ index });

  // useEffect(() => {
  //   const currentPomoIndex = dailyData
  //     .filter(item => item.active)[0]
  //     ?.id.toString();
  //   flatListRef.current.scrollToIndex({
  //     index: currentPomoIndex ? currentPomoIndex : 1,
  //   });
  // }, []);
  useEffect(() => {
    if (route.params?.drawerRef) {
      route.params?.drawerRef.current.scrollToIndex({
        index: Math.floor(currentItemViewed.id / 2),
      });
    }
  }, [currentItemViewed]);

  useEffect(() => {
    if (flatListRef.current) {
      scrollTo(route.params.id);
    }
  }, [route.params.id]);

  const handleAddTask = () => {
    console.log("task added");
    setTaskVisible(false);
    var newTask = {
      done: false,
      text,
      id: getNewId(currentItemViewed.tasks),
    };
    currentItemViewed.tasks.push(newTask);
    TasksRefresh();
    setStorage(dailyPomosStorageKey, dailyData);
  };
  // useLayoutEffect(() => navigation.setOptions({ dailyData }), [dailyData]);

  return (
    <Provider>
      <Screen>
        <Divider />
        <FlatList
          data={dailyData}
          // extraData={dailyData}
          keyExtractor={item => item.id}
          horizontal
          snapToInterval={itemWidth} //? (2 * itemWidth) / 3 normalement "itemwidth" suffit mais là yavait un bug
          decelerationRate="normal"
          bounces={false}
          disableIntervalMomentum={route.params.preciseScroll} // * True for scrolling 1 pomo at the time
          initialScrollIndex={selectedItemIndex}
          ref={
            // refreshingDone ?
            flatListRef
            //  : null
          }
          getItemLayout={(data, index) => ({
            length: itemWidth,
            offset: itemWidth * index,
            index,
          })}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => {
            const bigItem = item;
            item.doneTaskNumber = item.tasks.filter(item => item.done).length;
            return (
              <View
                style={{
                  width: screenWidth,
                  height: "100%",
                  backgroundColor: colors.lightGrey,
                }}
              >
                {/*//* Pomo header */}
                <View
                  style={{
                    padding: 10,
                    // flexDirection: "row",
                    // alignItems: "center",
                    // justifyContent: "space-between",
                  }}
                >
                  <PomoHour
                    hour={item.hour}
                    // active={bigItem.active}
                    onPress={() => {
                      var newTask = {
                        done: false,
                        text:
                          "New Task " + Math.random().toString(36).substr(2, 7),
                        id: getNewId(currentItemViewed.tasks),
                      };
                      currentItemViewed.tasks.push(newTask);
                      TasksRefresh();
                      setStorage(dailyPomosStorageKey, dailyData);
                    }}
                    backgroundColor={item.pomoType.icon.backgroundColor + "30"}
                  />
                  <AppPicker
                    pomo={item}
                    data={{ dailyData, setDailyData }}
                    refreshDailyData={refreshDailyData}
                    active={item.active}
                  />
                </View>
                <Divider />

                {/* // * tasks */}
                <View
                  style={{
                    flex: 1,
                    backgroundColor: item.pomoType.icon.backgroundColor + "28", // "#00FF00" + "20",
                  }}
                >
                  <FlatList
                    data={item.tasks}
                    keyExtractor={item => item.id}
                    refreshing={tasksRefreshing}
                    renderItem={({ item }) => {
                      return (
                        <>
                          {!item.done && (
                            <AppTask
                              text={item.text}
                              id={item.id}
                              handleButton={() => {
                                item.done = !item.done;
                                TasksRefresh();
                                setStorage(dailyPomosStorageKey, dailyData);
                              }}
                              handleDelete={() => {
                                bigItem.tasks = bigItem.tasks.filter(
                                  task => task.id != item.id
                                );
                                TasksRefresh();
                                setStorage(dailyPomosStorageKey, dailyData);
                              }}
                              onChangeText={text => {
                                // var newTask = {
                                //   done: item.done,
                                //   text,
                                //   id: item.id,
                                // };
                                // currentItemViewed.tasks.push(newTask);
                                item.text = text;
                                TasksRefresh();
                                setStorage(dailyPomosStorageKey, dailyData);
                              }}
                            />
                          )}
                        </>
                      );
                    }}
                  />
                  {bigItem.doneTaskNumber > 0 && (
                    <List.Accordion
                      title="Terminées"
                      style={{
                        backgroundColor:
                          bigItem.pomoType.icon.backgroundColor + "90",
                      }}
                      titleStyle={{
                        color: colors.black,
                        opacity: 0.7,
                      }}
                    >
                      <FlatList
                        data={item.tasks}
                        keyExtractor={item => item.id}
                        refreshing={tasksRefreshing}
                        renderItem={({ item }) => {
                          return (
                            <>
                              {item.done && (
                                <AppTask
                                  text={item.text}
                                  done
                                  handleButton={() => {
                                    item.done = !item.done;
                                    TasksRefresh();
                                  }}
                                  handleDelete={() => {
                                    bigItem.tasks = bigItem.tasks.filter(
                                      task => task.id != item.id
                                    );
                                    TasksRefresh();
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
                backgroundColor: colors.lightGrey,
              }}
            />
          )}
          onViewableItemsChanged={onViewRef.current}
          viewabilityConfig={viewConfigRef.current}
          refreshing={refreshing}
          onRefresh={() => refreshDailyData()}
          //   setDailyData(dailyData);

          //   setRefreshing(true);
          //   setTimeout(() => {
          //     setRefreshing(false);
          //   }, 1000);
          // }}
        />
        <TouchableNativeFeedback
          onPress={
            () => scrollTo(getActiveItem(dailyData).id)
            // setIndexToScrollTo(getActiveItem(dailyData).id)
          }
        >
          <View style={[styles.footer, shadow]}>
            <LeftPomoButton
              onPress={() => {
                let newIndex = currentItemViewed.id - 1;
                setCurrentItemViewed(dailyData[newIndex]);
                scrollTo(newIndex);
              }}
              show={dailyData.find(i => i.id === currentItemViewed.id - 1)}
              iconName={
                dailyData.find(i => i.id === currentItemViewed.id - 1)?.pomoType
                  .icon.name
              }
            />
            <FAB
              style={styles.addTaskButton}
              onPress={() => {
                setTaskVisible(true), setText("");
              }}
              icon="plus"
              color={colors.primaryLight}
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
                  .icon.name
              }
            />
          </View>
        </TouchableNativeFeedback>
        <Portal>
          <Dialog visible={taskVisible} onDismiss={() => setTaskVisible(false)}>
            <Dialog.Content>
              <TextInput
                autoFocus
                placeholder="Nouvelle tâche"
                value={text}
                maxLength={29}
                onChangeText={text => setText(text)}
                onSubmitEditing={handleAddTask}
                style={{ backgroundColor: colors.transp }}
                underlineColor={colors.transp}
                activeUnderlineColor={colors.transp}
                selectionColor={colors.secondaryReallySoft}
                right={
                  //? Clear text button
                  <TextInput.Icon
                    name={() => (
                      <Icon
                        name="close"
                        size={40}
                        color={!!text ? colors.grey : colors.transp}
                      />
                    )}
                    onPress={() => setText("")}
                  />
                }
              />
            </Dialog.Content>
            <Dialog.Actions>
              <Button
                color={colors.secondary}
                onPress={() => setTaskVisible(false)}
              >
                Annuler
              </Button>
              <Button
                color={colors.secondary}
                disabled={!!!text}
                onPress={handleAddTask}
              >
                AJOUTER
              </Button>
            </Dialog.Actions>
          </Dialog>
        </Portal>
      </Screen>
    </Provider>
  );
}

const styles = StyleSheet.create({
  addTaskButton: {
    backgroundColor: colors.black,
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
    backgroundColor: colors.primary,
    paddingHorizontal: 10,
    // borderTopWidth: 3,
    // borderColor: colors.primaryDark, // colors.black,
  },
  headerContainer: {
    height: 70,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
});
