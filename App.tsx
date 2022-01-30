import React, { useEffect, useState } from "react";
import {
  Alert,
  BackHandler,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createDrawerNavigator } from "@react-navigation/drawer";

import Home from "./app/screens/Home";
import Edit from "./app/screens/Edit";
import routes from "./app/config/routes";

import { LogBox } from "react-native";
import ShowDay from "./app/screens/ShowDay";
import AppButton from "./app/components/AppButton";
import { screenWidth, deeplyClone } from "./app/config/utils";
import {
  dailyPomosStorageKey,
  dataPomos,
  dataPomoTypes,
  hoursToRenderStorageKey,
  pomoTypesStorageKey,
} from "./app/config/data";
import colors from "./app/config/colors";
import Screen from "./app/components/Screen";
import { readStorage, setStorage } from "./app/config/storageAPI";
import { Dialog, Divider, Menu, Provider, Button } from "react-native-paper";
import AppText from "./app/components/AppText";
import Modal from "react-native-modal";
import Slider from "./app/components/AppSlider";
import CloseButton from "./app/components/CloseButton";
import Icon from "./app/components/Icon";
import { currentCompareHour, renderLeftHour } from "./app/config/date";

LogBox.ignoreLogs([
  "Non-serializable values were found in the navigation state",
  "componentWillReceiveProps has been renamed, and is not recommended for use.",
  "componentWillMount has been renamed, and is not recommended for use.",
]);

// const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

const resetPomosData = deeplyClone(dataPomos[0].dailyPomos);
const resetPomoTypesData = deeplyClone(dataPomoTypes.slice(0, 1));

console.log("\nRefresh");

export default function App() {
  const [dailyData, setDailyData] = useState(resetPomosData);
  const [pomoTypes, setPomoTypes] = useState(resetPomoTypesData);
  const [settingsMenuVisible, setSettingsMenuVisible] = useState(false);
  // const [hoursPickerVisible, setHoursPickerVisible] = useState(false);
  // const [hoursToRender, setHoursToRender] = useState([0, 24]);
  const [darkTheme, setDarkTheme] = useState(false);
  const [finishedLoading, setFinishedLoading] = useState(false);
  const [preciseScroll, setPreciseScroll] = useState(false);

  // const [testStateid, setTestStateid] = useState(0);

  // useEffect(() => {
  //   console.log(testStateid);
  //   setTestStateid(testStateid + 1);
  //   setTimeout(() => setTestStateid(testStateid + 1), 3000);
  // }, []);

  // function onHoursToRenderChange(item) {
  //   setHoursToRender(item);
  //   setStorage(hoursToRenderStorageKey, item);
  // }
  // function setHoursToRenderFromStorage() {
  //   readStorage(hoursToRenderStorageKey).then(dataStored => {
  //     if (dataStored) {
  //       setHoursToRender(dataStored);
  //     }
  //   });
  // }
  function setDailyDataFromStorage() {
    readStorage(dailyPomosStorageKey).then(dataStored => {
      setDailyData(dataStored);
      setFinishedLoading(true);
    });
  }
  function resetDailyPomosStorage() {
    setStorage(dailyPomosStorageKey, resetPomosData).then(
      () => setDailyDataFromStorage()
      // setDailyDataFromStorage(hoursToRender)
    );
  }

  function setPomoTypesFromStorage() {
    readStorage(pomoTypesStorageKey).then(dataStored => {
      setPomoTypes(dataStored);
    });
  }
  function resetPomoTypesStorage() {
    setStorage(pomoTypesStorageKey, resetPomoTypesData).then(
      () => setPomoTypesFromStorage()
      // setDailyDataFromStorage(hoursToRender)
    );
  }

  // function setDailyDataFromStorage(sliceInterval: number[] = []) {
  //   readStorage(dailyPomosStorageKey).then(dataStored => {
  //     if (dataStored.length == 0) {
  //       dataStored = resetPomosData;
  //       // console.log("dataStored of length  0");
  //     }
  //     if (sliceInterval.length != 0) {
  //       // console.log("There is a slice interval !");
  //       const min = sliceInterval[0] * 2;
  //       const max = sliceInterval[1] * 2 + 2;
  //       const dataStoredSliced = deeplyClone(resetPomosData).slice(min, max);
  //       dataStoredSliced.forEach((value, i) => {
  //         value.id = i;
  //         const stored = dataStored.filter(item => item.hour == value.hour)[0];
  //         if (!!stored) {
  //           value.pomoType = stored.pomoType;
  //           value.tasks = stored.tasks;
  //           value.doneTaskNumber = stored.doneTaskNumber;
  //         }
  //       });
  //       setDailyData(dataStoredSliced);
  //       setStorage(dailyPomosStorageKey, dataStoredSliced);
  //     } else {
  //       setDailyData(dataStored);
  //     }
  //     setFinishedLoading(true);
  //   });
  // }

  useEffect(() => {
    var previousTime = "";
    const interval = setInterval(() => {
      // console.log("interval App", previousTime);
      // console.log(previousTime != currentCompareHour());
      if (previousTime != currentCompareHour()) {
        readStorage(dailyPomosStorageKey).then(dataStored => {
          const newData = deeplyClone(dataStored);
          newData.forEach(item => {
            if (renderLeftHour(item.hour) == currentCompareHour()) {
              item.active = true;
              // console.log(item.pomoType.name, item.hour);
            } else {
              item.active = false;
            }
          });
          setDailyData(newData);
          setStorage(dailyPomosStorageKey, newData);
        });
      }
      previousTime = currentCompareHour();
      // console.log("hi");
      // setDailyData(dailyData);
    }, 5000);

    return () => clearInterval(interval); // This represents the unmount function, in which you need to clear your interval to prevent memory leaks.
  }, []);

  // useEffect(() => {
  //   console.log(
  //     "currentCompareHour changed (no function) !",
  //     currentCompareHour()
  //   );
  // }, [currentCompareHour]);

  useEffect(() => {
    setDailyDataFromStorage();
    // setHoursToRenderFromStorage();
  }, []);

  return (
    <Provider>
      <NavigationContainer>
        <Drawer.Navigator
          drawerContent={props => (
            <ShowDay
              {...props}
              data={{ dailyData, setDailyData, pomoTypes, setPomoTypes }}
              preciseScroll={preciseScroll}
              finishedLoading={finishedLoading}
            />
          )}
          screenOptions={{
            lazy: false,
            drawerStyle: {
              backgroundColor: colors.secondaryReallySoft,
              width: "88%",
              borderTopRightRadius: 20,
              borderBottomRightRadius: 20,
            },
          }}
        >
          <Drawer.Screen
            name={routes.HOME}
            component={Home}
            initialParams={{
              // params: route.params,
              // data: { dailyData, setDailyData },
              id: 0,
              preciseScroll: false,
              // testStateid,
            }}
            options={{
              title: "Pomodoroz 2.1.2",
              // headerTitle: props => <LogoTitle {...props} />,
              drawerType: screenWidth >= 768 ? "permanent" : "front",
              // headerTintColor: colors.secondaryDark,
              // headerTitleStyle: { color: colors.secondaryDark },
              // headerStyle: {
              //   backgroundColor: colors.primary,
              // },
              headerRight: () => (
                <View
                  style={{
                    // paddingTop: 10,
                    flexDirection: "row",
                    justifyContent: "center",
                  }}
                >
                  <Menu
                    visible={settingsMenuVisible}
                    onDismiss={() => setSettingsMenuVisible(false)}
                    anchor={
                      <AppButton
                        iconName="dots-vertical"
                        // iconColor={colors.secondaryDark}
                        onPress={() => setSettingsMenuVisible(true)}
                        // roundFeedback
                      />
                    }
                  >
                    <Menu.Item
                      icon="delete"
                      title="Reset day"
                      onPress={() => {
                        resetDailyPomosStorage();
                        setSettingsMenuVisible(false);
                      }}
                    />
                    <Menu.Item
                      icon="delete"
                      title="Reset pomos"
                      onPress={() => {
                        resetPomoTypesStorage();
                        setSettingsMenuVisible(false);
                      }}
                    />
                    {/* <Menu.Item
                      icon="clock"
                      title="Set hours/day"
                      onPress={() => setHoursPickerVisible(true)}
                    /> */}
                    {/* <Modal
                      isVisible={hoursPickerVisible}
                      animationIn="slideInRight"
                      animationOut="slideOutRight"
                      animationInTiming={100}
                      // useNativeDriverForBackdrop
                      swipeDirection={["right"]}
                      onSwipeComplete={() => setHoursPickerVisible(false)}
                    >
                      <View
                        style={{
                          backgroundColor: colors.white,
                          paddingVertical: 10,
                          borderRadius: 20,
                          // height: "50%",
                        }}
                      >
                        <View
                          style={{
                            flexDirection: "row",
                            justifyContent: "flex-end",
                            alignItems: "center",
                          }}
                        >
                          <AppText>Définissez vos heures d'éveil</AppText>
                          <CloseButton
                            onPress={() => setHoursPickerVisible(false)}
                          />
                        </View>
                        <Slider
                          selectedHours={hoursToRender}
                          onSelectedHours={item => {
                            onHoursToRenderChange(item);
                            setDailyDataFromStorage(item);
                            setSettingsMenuVisible(false);
                          }}
                          setHoursPickerVisible={setHoursPickerVisible}
                        />
                      </View>
                    </Modal> */}
                    <Menu.Item
                      icon={
                        darkTheme
                          ? require("./app/assets/Icons/darkTheme.png")
                          : require("./app/assets/Icons/lightTheme.png")
                      }
                      onPress={() => setDarkTheme(!darkTheme)}
                      title={darkTheme ? "Dark Theme" : "Light theme"}
                    />
                    <Menu.Item
                      icon={preciseScroll ? "speedometer-slow" : "speedometer"}
                      onPress={() => setPreciseScroll(!preciseScroll)}
                      title="Precise Scroll"
                    />
                    <Divider />
                    <Menu.Item
                      icon="piggy-bank"
                      onPress={() => Alert.alert("Tu me dois 5€.")}
                      title="Donate !"
                    />
                  </Menu>
                </View>
              ),
            }}
          />
        </Drawer.Navigator>

        {/* <Screen>
      <Stack.Navigator initialRouteName={routes.HOME}>
        <Stack.Screen
          name={routes.HOME}
          component={Home}
          initialParams={{}}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={routes.EDIT}
          component={Edit}
          initialParams={{
            title: "Edit your Pomodoro",
            iconName: "email",
          }}
          options={{ headerShown: false }}
        />
      </Stack.Navigator> */}
        {/* </Screen> */}
      </NavigationContainer>
    </Provider>
  );
}

const styles = StyleSheet.create({});
