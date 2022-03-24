import React, { useEffect, useRef, useState } from "react";
import { Alert, AppState, View } from "react-native";
import { getActiveItem, resetDayDataPomos } from "../config/data/data";
import { readStorage, setStorage } from "../config/storageAPI";
import { dailyPomosSK } from "../config/data/storageKeys";
import {
  currentCompareHour,
  currentHour,
  isItTheCurrentPomo,
} from "../config/date";
import { Divider, Menu, Provider } from "react-native-paper";
import ShowDay from "./ShowDay";
import colors from "../config/colors";
import Home from "./Home";
import AppButton from "../components/AppButton";
import Drawer from "react-native-drawer";
import AppText from "../components/AppText";
import GestureRecognizer from "react-native-swipe-gestures";
import { deeplyClone } from "../config/utils";
import PomoHour from "../components/PomoHour";
import DayProgressionBar from "../components/DayProgressionBar";

//? https://raw.githubusercontent.com/oblador/react-native-vector-icons/master/glyphmaps/MaterialCommunityIcons.json

// const resetIconsData = deeplyClone(createPomoDataIcons);
console.log("\nRefresh");

export default function Navigator({
  version = "0.0.0",
  storedDailyData,
  storedPomoTypes,
  storedIcons,
  onLayout,
}) {
  const [dailyData, setDailyData] = useState(storedDailyData);

  const [settingsMenuVisible, setSettingsMenuVisible] = useState(false);

  // const [darkTheme, setDarkTheme] = useState(false);
  const [preciseScroll, setPreciseScroll] = useState(false);
  const [compteur, setCompteur] = useState(5);

  function whatIsTheCurrentPomo() {
    // const newData = dailyData;
    // newData.forEach(item => {
    //   if (isItTheCurrentPomo(item.hour)) {
    //     item.active = true;
    //   } else {
    //     item.active = false;
    //   }
    // });
    setDailyData(
      dailyData.map(item =>
        isItTheCurrentPomo(item.hour)
          ? { ...item, active: true }
          : { ...item, active: false }
      )
    );
  }

  useEffect(() => {
    whatIsTheCurrentPomo();
    var previousTime = "";
    const interval = setInterval(() => {
      if (previousTime != currentCompareHour()) {
        whatIsTheCurrentPomo();
      }
      // console.log(previousTime != currentCompareHour());
      previousTime = currentCompareHour();
    }, 1000);
    return () => clearInterval(interval); // This represents the unmount function, in which you need to clear your interval to prevent memory leaks.
  }, []);

  const drawerRef = useRef(null);

  const firstItemIndex = getActiveItem(dailyData).id;
  const initialItem = dailyData[firstItemIndex];
  const [currentItemViewed, setCurrentItemViewed] = useState(initialItem);

  const [scrollId, setScrollId] = useState(firstItemIndex);
  const [drawerScroll, setDrawerScroll] = useState(false);

  const [resetDay, setResetDay] = useState(false);

  const appState = useRef(AppState.currentState);
  const _handleAppStateChange = nextAppState => {
    if (
      appState.current.match(/inactive|background/) &&
      nextAppState === "active"
    ) {
      readStorage(dailyPomosSK).then(dataStored => setDailyData(dataStored));
      whatIsTheCurrentPomo();
      // console.log("App has come to the foreground!");
    }
    appState.current = nextAppState;
    // console.log("AppState", appState.current);
  };
  useEffect(() => {
    AppState.addEventListener("change", _handleAppStateChange);
    return () => {
      AppState.removeEventListener("change", _handleAppStateChange);
    };
  }, []);

  return (
    <View style={{ flex: 1 }} onLayout={onLayout}>
      <Provider>
        <Drawer
          ref={drawerRef}
          type="overlay"
          content={
            <ShowDay
              version={version}
              dailyData={dailyData}
              onPomoDrawerPress={id => {
                setScrollId(id);
                setDrawerScroll(true);
                setTimeout(() => setDrawerScroll(false), 20);
                drawerRef.current.close();
              }}
              currentItemId={currentItemViewed.id}
            />
          }
          tapToClose={true}
          openDrawerOffset={0.12}
          panCloseMask={0.15}
          styles={{
            mainOverlay: { backgroundColor: "black", opacity: 0 },
            drawer: {
              backgroundColor: colors.secondaryReallySoft,
              width: "88%",
              borderTopRightRadius: 20,
              borderBottomRightRadius: 20,
              position: "absolute",
            },
          }}
          tweenDuration={220}
          tweenHandler={percent => ({
            mainOverlay: { opacity: percent * 0.6 },
          })}
          tweenEasing="easeOutQuad"
        >
          {/*//* HEADER  */}
          <View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <GestureRecognizer
                onSwipeRight={() => drawerRef.current.open()}
                config={{
                  velocityThreshold: 0.05,
                  directionalOffsetThreshold: 300,
                  gestureIsClickThreshold: 5,
                }}
              >
                <AppButton
                  iconName="menu"
                  onPress={() => drawerRef.current.open()}
                />
              </GestureRecognizer>
              <DayProgressionBar hour={currentItemViewed.hour} />
              <Menu
                visible={settingsMenuVisible}
                onDismiss={() => setSettingsMenuVisible(false)}
                anchor={
                  <AppButton
                    iconName="dots-vertical"
                    onPress={() => setSettingsMenuVisible(true)}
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
                {/* <Menu.Item
                    icon={
                      darkTheme
                        ? require("../assets/Icons/darkTheme.png")
                        : require("../assets/Icons/lightTheme.png")
                    }
                    onPress={() => setDarkTheme(!darkTheme)}
                    title={darkTheme ? "Dark Theme" : "Light theme"}
                  /> */}
                <Menu.Item
                  icon={preciseScroll ? "speedometer-slow" : "speedometer"}
                  onPress={() => setPreciseScroll(!preciseScroll)}
                  title="Precise Scroll"
                />

                <Menu.Item
                  icon="delete"
                  title="Reset Day"
                  onPress={() => {
                    Alert.alert(
                      "Attention !",
                      // "Cette action supprimera définitivement tout ce que vous avez fait sur l'application. Pas de retour en arrière !",
                      "Cette action remettra à 0 votre journée. Pas de retour en arrière !",
                      [
                        {
                          text: "Réinitialiser",
                          onPress: () => {
                            setDailyData(deeplyClone(resetDayDataPomos));
                            setStorage(dailyPomosSK, resetDayDataPomos);
                            setSettingsMenuVisible(false);
                            setResetDay(true);
                            setTimeout(() => setResetDay(false), 20);
                          },
                          // () => {
                          //   // resetDailyPomosStorage();
                          //   // setTimeout(() => whatIsTheCurrentPomo(), 200);
                          //   // resetPomoTypesStorage();
                          //   // resetIconsStorage();
                          //   setSettingsMenuVisible(false);
                          // },
                          style: "destructive",
                        },
                        { text: "Annuler" },
                      ],
                      { cancelable: false }
                    );
                  }}
                />
                <Menu.Item
                  icon="export"
                  onPress={() => {
                    console.log("n'abandonne pas tes rêves");
                    // // create a path you want to write to
                    // // :warning: on iOS, you cannot write into `RNFS.MainBundlePath`,
                    // // but `RNFS.DocumentDirectoryPath` exists on both platforms and is writable
                    // var path = RNFS.ExternalDirectoryPath + "/test.txt";

                    // // write the file
                    // RNFS.writeFile(path, "Lorem ipsum dolor sit amet", "utf8")
                    //   .then(success => {
                    //     console.log("FILE WRITTEN!");
                    //   })
                    //   .catch(err => {
                    //     console.log(err.message);
                    //   });
                  }}
                  title="Export Data"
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

            <PomoHour hour={currentItemViewed.hour} />
          </View>
          <Home
            preciseScroll={preciseScroll}
            data={{ dailyData, setDailyData }}
            initialItemIndex={dailyData.findIndex(i => i.id == initialItem.id)}
            currentItemState={{ currentItemViewed, setCurrentItemViewed }}
            drawerScrollId={scrollId}
            drawerScroll={drawerScroll}
            // refreshing={refreshing}
            storedPomoTypes={storedPomoTypes}
            storedIcons={storedIcons}
            resetDay={resetDay}
          />
        </Drawer>
      </Provider>
    </View>
  );
}
