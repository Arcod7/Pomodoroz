import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";

import Home from "./app/screens/Home";
import routes from "./app/config/routes";
import { LogBox } from "react-native";
import ShowDay from "./app/screens/ShowDay";
import AppButton from "./app/components/AppButton";
import { screenWidth, deeplyClone } from "./app/config/utils";
import {
  createPomoDataIcons,
  dataPomos,
  dataPomoTypes,
} from "./app/config/data/data";
import colors from "./app/config/colors";
import { readStorage, setStorage } from "./app/config/storageAPI";
import { Divider, Menu, Provider } from "react-native-paper";
import { currentCompareHour, renderLeftHour } from "./app/config/date";
import {
  dailyPomosSK,
  iconsStoredSK,
  pomoTypesSK,
} from "./app/config/data/storageKeys";

LogBox.ignoreLogs([
  "Non-serializable values were found in the navigation state",
  "componentWillReceiveProps has been renamed, and is not recommended for use.",
  "componentWillMount has been renamed, and is not recommended for use.",
  "Can't perform a React state update on an unmounted component",
]);

//? https://raw.githubusercontent.com/oblador/react-native-vector-icons/master/glyphmaps/MaterialCommunityIcons.json

const Drawer = createDrawerNavigator();

const resetPomosData = deeplyClone(dataPomos[0].dailyPomos);
const resetPomoTypesData = deeplyClone(
  dataPomoTypes
  // .slice(0, 1)
);
const resetIconsData = deeplyClone(createPomoDataIcons);
console.log("\nRefresh");

export default function App() {
  const [dailyData, setDailyData] = useState(resetPomosData);
  // const [pomoTypes, setPomoTypes] = useState(resetPomoTypesData); //? sert à rien
  // const [icons, setIcons] = useState(resetIconsData); //? sert à rien
  const [settingsMenuVisible, setSettingsMenuVisible] = useState(false);
  const [darkTheme, setDarkTheme] = useState(false);
  const [finishedLoading, setFinishedLoading] = useState(false);
  const [preciseScroll, setPreciseScroll] = useState(false);
  const [compteur, setCompteur] = useState(5);

  function setDailyDataFromStorage() {
    readStorage(dailyPomosSK).then(dataStored => {
      setDailyData(dataStored);
      setFinishedLoading(true);
    });
  }
  function resetDailyPomosStorage() {
    setStorage(dailyPomosSK, resetPomosData).then(() =>
      setDailyDataFromStorage()
    );
  }

  // function setPomoTypesFromStorage() {
  //   readStorage(pomoTypesSK).then(dataStored => {
  //     setPomoTypes(dataStored);
  //   });
  // }
  function resetPomoTypesStorage() {
    setStorage(pomoTypesSK, resetPomoTypesData);
    // .then(() =>
    //   setPomoTypesFromStorage()
    // );
  }
  function resetIconsStorage() {
    setStorage(iconsStoredSK, resetIconsData);
  }
  function whatIsTheCurrentPomo() {
    readStorage(dailyPomosSK).then(dataStored => {
      const newData = deeplyClone(dataStored);
      newData.forEach(item => {
        if (renderLeftHour(item.hour) == currentCompareHour()) {
          item.active = true;
        } else {
          item.active = false;
        }
      });
      setDailyData(newData);
      setStorage(dailyPomosSK, newData);
    });
  }
  useEffect(() => {
    var previousTime = "";
    const interval = setInterval(() => {
      if (previousTime != currentCompareHour()) {
        whatIsTheCurrentPomo();
      }
      previousTime = currentCompareHour();
    }, 5000);

    return () => clearInterval(interval); // This represents the unmount function, in which you need to clear your interval to prevent memory leaks.
  }, []);

  useEffect(() => {
    setDailyDataFromStorage();
    // resetDailyPomosStorage();
    // resetPomoTypesStorage();
  }, []);

  return (
    <Provider>
      {/* {0 == 1 && ( */}
      <NavigationContainer>
        <Drawer.Navigator
          drawerContent={props => (
            <ShowDay
              {...props}
              data={{ dailyData, setDailyData }}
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
              id: 0,
              preciseScroll: false,
            }}
            options={{
              title: "Pomodoroz 2.1.9",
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
                    {/* <Menu.Item
                      icon="delete"
                      title="Reset day"
                      onPress={() => {
                        resetDailyPomosStorage();
                        setTimeout(() => whatIsTheCurrentPomo(), 100);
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
                    <Menu.Item
                      icon="delete"
                      title="Reset icons"
                      onPress={() => {
                        resetIconsStorage();
                        setSettingsMenuVisible(false);
                      }}
                    /> */}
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

                    <Menu.Item
                      icon="delete"
                      title="Reset"
                      onPress={() => {
                        Alert.alert(
                          "Attention !",
                          "Cette action supprimera définitivement tout ce que vous avez fait sur l'application. Pas de retour en arrière !",
                          [
                            {
                              text: "Réinitialiser",
                              onPress: () => {
                                resetDailyPomosStorage();
                                setTimeout(() => whatIsTheCurrentPomo(), 200);
                                resetPomoTypesStorage();
                                resetIconsStorage();
                                setSettingsMenuVisible(false);
                              },
                              style: "destructive",
                            },
                            { text: "Annuler" },
                          ],
                          { cancelable: false }
                        );
                      }}
                    />
                    <Divider />
                    <Menu.Item
                      icon="piggy-bank"
                      onPress={() => {
                        setCompteur(compteur ** 2);
                        Alert.alert("Tu me dois " + compteur + "€.");
                      }}
                      title="Donate !"
                    />
                  </Menu>
                </View>
              ),
            }}
          />
        </Drawer.Navigator>
      </NavigationContainer>
      {/* )} */}
    </Provider>
  );
}
