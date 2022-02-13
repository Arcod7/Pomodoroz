import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  TouchableNativeFeedback,
} from "react-native";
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
  TextInput,
} from "react-native-paper";
import { readStorage, setStorage } from "../config/storageAPI";
import { dataPomos, getActiveItem } from "../config/data/data";
import AppTask from "../components/AppTask";
import PomoHour from "../components/PomoHour";
import Icon from "../components/Icon";
import { dailyPomosSK, pomoTypesSK } from "../config/data/storageKeys";

const separatorWidth = 5;
const itemWidth = screenWidth + separatorWidth;

export default function Home({ route }) {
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
      route.params.onChangeItemViewed(currentItemViewed.id);
    }
  }, [currentItemViewed]);

  useEffect(() => {
    if (flatListRef.current) {
      scrollTo(route.params.id);
    }
  }, [route.params.id]);

  const handleAddTask = () => {
    //? Need to handle :

    //? - New Daily Data (storage)
    console.log("task added");
    //? - new tasks (show it everywhere)
    var newTask = {
      done: false,
      text,
      id: getNewId(currentItemViewed.pomoType.tasks),
    };
    // dailyData.forEach(item => {if item.pomoType.id ==})
    //? - New pomo (storage)
    var newPomo = currentItemViewed.pomoType;
    newPomo.tasks.push(newTask);
    var newDailyData = dailyData.map(item =>
      item.pomoType.id == currentItemViewed.pomoType.id
        ? { ...item, pomoType: newPomo }
        : item
    );
    readStorage(pomoTypesSK).then(dataStored => {
      var newPomoTypes = dataStored.map(item =>
        item.id == newPomo.id ? newPomo : item
      );
      setStorage(pomoTypesSK, newPomoTypes);
    });
    setStorage(dailyPomosSK, newDailyData);
    setDailyData(newDailyData);
    // TasksRefresh();
    setTaskVisible(false);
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
            // console.log(item);
            item.pomoType.doneTaskNumber = item.pomoType.tasks.filter(
              item => item.done
            ).length;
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
                        id: getNewId(currentItemViewed.pomoType.tasks),
                      };
                      currentItemViewed.pomoType.tasks.push(newTask);
                      TasksRefresh();
                      setStorage(dailyPomosSK, dailyData);
                    }}
                    backgroundColor={item.pomoType.icon.backgroundColor + "30"}
                  />
                  <AppPicker
                    pomo={item}
                    data={{ dailyData, setDailyData }}
                    refreshDailyData={refreshDailyData}
                    active={item.active}
                    onPomoChange={newPomo => {
                      setCurrentItemViewed(newPomo);
                    }}
                  />
                </View>
                <Divider />

                {/* // * tasks */}
                <View
                  style={{
                    flex: 1,
                    backgroundColor: item.pomoType.icon.backgroundColor + "28",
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
                              text={item.text}
                              id={item.id}
                              handleButton={() => {
                                item.done = !item.done;
                                TasksRefresh();
                                setStorage(dailyPomosSK, dailyData);
                              }}
                              handleDelete={() => {
                                bigItem.pomoType.tasks =
                                  bigItem.pomoType.tasks.filter(
                                    task => task.id != item.id
                                  );
                                TasksRefresh();
                                setStorage(dailyPomosSK, dailyData);
                              }}
                              onChangeText={text => {
                                item.text = text;
                                TasksRefresh();
                                setStorage(dailyPomosSK, dailyData);
                              }}
                            />
                          )}
                        </>
                      );
                    }}
                  />
                  {bigItem.pomoType.doneTaskNumber > 0 && (
                    <List.Accordion
                      title={
                        "Terminées (" + bigItem.pomoType.doneTaskNumber + ")"
                      }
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
                        data={item.pomoType.tasks}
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
                                    bigItem.pomoType.tasks =
                                      bigItem.pomoType.tasks.filter(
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
