import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  FlatList,
  TextInput,
} from "react-native";
import AppText from "../components/AppText";
import Screen from "../components/Screen";
import colors from "../config/colors";
import { getNewId, screenWidth } from "../config/utils";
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
} from "react-native-paper";
import { readStorage, setStorage } from "../config/storageAPI";
import { dailyPomosStorageKey, dataPomos } from "../config/data";
import AppTask from "../components/AppTask";
import PomoHour from "../components/PomoHour";
import AppButton from "../components/AppButton";
import { currentCompareHour, renderLeftHour } from "../config/date";

const separatorWidth = 10;
const itemWidth = screenWidth + separatorWidth;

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

  // console.log(dailyData[0]);

  const firstItemIndex = route.params.id;
  // const firstItemIndex = dailyData.filter(item => item.active)[0].id;
  // renderLeftHour(item.hour) == currentCompareHour

  // Need to change later, "item" is the item it will scroll to

  const item = dailyData[firstItemIndex];
  const selectedItemIndex = dailyData.findIndex(i => i.id == item.id);
  const [currentItemViewed, setCurrentItemViewed] = useState(item);
  const [refreshing, setRefreshing] = useState(false);

  // function handleHorizontalButtonScroll (direction='') {
  //   setIndexToScrollTo(currentItemViewed.id);
  //   if (direction == 'left') {
  //     const newIndex = currentItemViewed.id - 1
  //   }
  //   if (newIndex == indexToScrollTo) {

  //   }
  //   flatListRef.current.scrollToIndex({
  //     index: indexToScrollTo,
  //   });
  // }
  const [indexToScrollTo, setIndexToScrollTo] = useState(currentItemViewed.id);
  // console.log(currentItemViewed.id);
  // useEffect(() => {
  //   console.log("indexToScrollTo", indexToScrollTo);
  //   console.log("currentItemViewed.id", currentItemViewed.id);
  //   // setIndexToScrollTo(currentItemViewed.id);
  // }, [currentItemViewed.id]);
  useEffect(() => {
    flatListRef.current.scrollToIndex({
      index: indexToScrollTo,
      animated: true,
      // duration: 1,
    });
  }, [indexToScrollTo]);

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
  // const refreshingDone = useRef(false);

  function refreshDailyData() {
    // * See "Workers" to make this in background bcz "async" doesn't work
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2);
  }

  // useEffect(() => {
  //   const currentPomoIndex = dailyData
  //     .filter(item => item.active)[0]
  //     ?.id.toString();
  //   flatListRef.current.scrollToIndex({
  //     index: currentPomoIndex ? currentPomoIndex : 1,
  //   });
  // }, []);
  useEffect(() => {
    // if (flatListRef.current) {
    //   flatListRef.current.scrollToIndex({
    //     index: route.params.id,
    //   });
    // }
    setIndexToScrollTo(route.params.id);
  }, [route.params.id]);

  // useEffect(() => {
  //   console.log("in Home : testStateId:", route.params.testStateId);
  // }, [route.params.testStateId]);
  useEffect(() => {
    if (route.params?.drawerRef) {
      route.params?.drawerRef.current.scrollToIndex({
        index: Math.floor(currentItemViewed.id / 2),
      });
    }
  }, [currentItemViewed]);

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
          snapToInterval={itemWidth}
          decelerationRate="normal"
          bounces={false}
          // disableIntervalMomentum // * True for scrolling 1 pomo at the time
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
            // item.active =
            // renderLeftHour(item.hour) == currentCompareHour() ? true : false;
            // const active = renderLeftHour(item.hour) == currentCompareHour();
            // if (active) {
            //   console.log("active");
            //   navigation.setParams({
            //     id: item.id.toString(),
            //   });
            // }
            return (
              <View
                style={{
                  width: screenWidth,
                  height: "100%",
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
          // onMomentumScrollEnd={() => {
          //   console.log("fini");
          //   flatListRef.current.scrollToIndex({
          //     index: currentItemViewed.id,
          //   });
          // }}
          // onMomentumScrollEnd={() => setIndexToScrollTo(currentItemViewed.id)}
          // onScrollEndDrag={() => {
          // console.log("\nseparator");
          // console.log(currentItemViewed.id);
          // setTimeout(() => console.log(currentItemViewed.id), 1000);
          // }}
          refreshing={refreshing}
          onRefresh={() => refreshDailyData()}
          //   setDailyData(dailyData);

          //   setRefreshing(true);
          //   setTimeout(() => {
          //     setRefreshing(false);
          //   }, 1000);
          // }}
        />
        <View style={styles.footer}>
          <LeftPomoButton
            onPress={
              () =>
                // handleHorizontalButtonScroll('left')
                {
                  if (indexToScrollTo > 0) {
                    setIndexToScrollTo(indexToScrollTo - 1);
                  }
                }

              // flatListRef.current.scrollToIndex({
              //   index: currentItemViewed.id - 1,
              // })
            }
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
            onPress={
              () => {
                if (indexToScrollTo < dailyData.length - 1) {
                  setIndexToScrollTo(indexToScrollTo + 1);
                }
              }

              // flatListRef.current.scrollToIndex({
              //   index: currentItemViewed.id + 1,
              // })
              // flatListRef.current.scrollToIndex({
              //   index: currentItemViewed.id + 1,
              // })
            }
            show={dailyData.find(i => i.id === currentItemViewed.id + 1)}
            iconName={
              dailyData.find(i => i.id === currentItemViewed.id + 1)?.pomoType
                .icon.name
            }
          />
        </View>
        <Portal>
          <Dialog visible={taskVisible} onDismiss={() => setTaskVisible(false)}>
            <Dialog.Content>
              <TextInput
                autoFocus
                placeholder="Nouvelle tâche"
                value={text}
                maxLength={29}
                onChangeText={text => setText(text)}
              />
            </Dialog.Content>
            <Dialog.Actions>
              <Button
                color={colors.secondary}
                disabled={!!!text}
                onPress={() => {
                  setTaskVisible(false);
                  var newTask = {
                    done: false,
                    text,
                    id: getNewId(currentItemViewed.tasks),
                  };
                  currentItemViewed.tasks.push(newTask);
                  TasksRefresh();
                  setStorage(dailyPomosStorageKey, dailyData);
                }}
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
  },
  headerContainer: {
    height: 70,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
});
