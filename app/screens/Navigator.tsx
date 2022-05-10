import React, { useContext, useEffect, useRef, useState } from "react";
import { Alert, AppState, View } from "react-native";
import {
  dayDataPomos,
  getActiveItem,
  resetDayDataPomos,
  resetPomoTypes,
} from "../config/data/data";
import { readStorage, setStorage } from "../config/storageAPI";
import SK from "../config/data/storageKeys";
import { currentCompareHour, isItTheCurrentPomo } from "../config/date";
import { Divider, Menu, Provider } from "react-native-paper";
import ShowDay from "./ShowDay";
import colors from "../config/colors";
import Home from "./Home";
import AppButton from "../components/AppButton";
import Drawer from "react-native-drawer";
import GestureRecognizer from "react-native-swipe-gestures";
import { deepEqual, deeplyClone } from "../config/utils";
import PomoHour from "../components/PomoHour";
import DayProgressionBar from "../components/DayProgressionBar";
import ExportImportModal from "./ExportImportModal";
import Screen from "../components/Screen";
import { ThemeContext } from "../../context-store/context";
import { Restart } from "fiction-expo-restart";

//? https://raw.githubusercontent.com/oblador/react-native-vector-icons/master/glyphmaps/MaterialCommunityIcons.json

console.log("\nRefresh");

export default function Navigator({
  version = "0.0.0",
  storedDailyData,
  storedPomoTypes,
  storedIcons,
  onLayout,
}: {
  version: string;
  storedDailyData: dayDataPomos;
  storedPomoTypes: [];
  storedIcons: [];
  onLayout: () => void;
}) {
  const { theme, setTheme } = useContext(ThemeContext);
  const handleThemeChange = () => {
    setStorage(SK.theme, theme === "light" ? "dark" : "light").then(() =>
      setTheme(theme === "light" ? "dark" : "light")
    );
  };

  const [dailyData, setDailyData] = useState(storedDailyData);

  const [settingsMenuVisible, setSettingsMenuVisible] = useState(false);
  const [exportImportVisible, setExportImportVisible] = useState(false);

  // const [fr, setFr] = useState(true);
  const [compteur, setCompteur] = useState(5);

  function whatIsTheCurrentPomo() {
    const newData = dailyData.map(item =>
      isItTheCurrentPomo(item.hour)
        ? { ...item, active: true }
        : { ...item, active: false }
    );
    setTimeout(() => setDailyData(newData), 100);
  }

  useEffect(() => {
    whatIsTheCurrentPomo();
    var previousTime = "";
    const interval = setInterval(() => {
      if (previousTime != currentCompareHour()) {
        whatIsTheCurrentPomo();
      }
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
      readStorage(SK.dailyPomos).then(dataStored => {
        dataStored.forEach((element, index) => {
          if (!deepEqual(element, dailyData[index])) {
            console.log(
              "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
            );
            console.log(
              element.hour,
              element.pomoTypeId,
              element.pomoType.iconName
            );
            console.log(
              "dailyData :",
              dailyData[index].hour,
              dailyData[index].pomoTypeId,
              dailyData[index].pomoType.iconName
            );

            Restart();
          }
        });
      });
      whatIsTheCurrentPomo();
      // console.log("App has come to the foreground!");
    }
    appState.current = nextAppState;
  };
  useEffect(() => {
    AppState.addEventListener("change", _handleAppStateChange);
    return () => {
      AppState.removeEventListener("change", _handleAppStateChange);
    };
  }, []);

  const [preciseScroll, setPreciseScroll] = useState(false);
  useEffect(() => {
    readStorage(SK.preciseScroll).then(dataStored => {
      if (dataStored) {
        setPreciseScroll(dataStored);
      }
    });
  }, []);

  return (
    <Screen onLayout={onLayout}>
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
                setTimeout(() => {
                  drawerRef.current.close();
                }, 120);
              }}
              currentItemId={currentItemViewed.id}
            />
          }
          tapToClose={true}
          openDrawerOffset={0.12}
          panCloseMask={0.15}
          styles={{
            mainOverlay: {
              backgroundColor: colors(theme).black,
              opacity: 0,
              elevation: 4,
            },
            drawer: {
              width: "88%",
              position: "absolute",
              elevation: 16,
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
                alignItems: "center",
                paddingHorizontal: 5,
                height: 60,
                backgroundColor: colors(theme).surface(4),
                elevation: 4,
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
                  iconColor={colors(theme).onSurface}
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
                    iconColor={colors(theme).onSurface}
                  />
                }
                // contentStyle={{
                //   backgroundColor: colors(theme).surface(8),
                //   elevation: 8,
                // }}
              >
                <Menu.Item
                  icon={
                    theme === "light"
                      ? require("../assets/Icons/lightTheme.png")
                      : require("../assets/Icons/darkTheme.png")
                  }
                  onPress={handleThemeChange}
                  title={theme === "light" ? "Light theme" : "Dark Theme"}
                />

                <Menu.Item
                  icon="restart"
                  title="Clear Day"
                  onPress={() => {
                    Alert.alert(
                      "Attention !",
                      "Cette action remettra à 0 votre journée. Pas de retour en arrière !",
                      [
                        {
                          text: "Réinitialiser",
                          onPress: () => {
                            setDailyData(deeplyClone(resetDayDataPomos));
                            setStorage(SK.dailyPomos, resetDayDataPomos);
                            setSettingsMenuVisible(false);
                            setResetDay(true);
                            setTimeout(() => setResetDay(false), 20);
                          },
                          style: "destructive",
                        },
                        { text: "Cancel" },
                      ],
                      { cancelable: false }
                    );
                  }}
                />
                <Menu.Item
                  icon="export"
                  onPress={() => setExportImportVisible(true)}
                  title="Export/Import"
                />
                {/* <Menu.Item
                  icon="account-voice"
                  onPress={() => setFr(fr => !fr)}
                  title={fr ? "Français" : "English"}
                /> */}
                <Menu.Item
                  icon={preciseScroll ? "speedometer-slow" : "speedometer"}
                  onPress={() => {
                    setStorage(SK.preciseScroll, !preciseScroll).then(() =>
                      setPreciseScroll(!preciseScroll)
                    );
                  }}
                  title="Precise Scroll"
                />
                <Menu.Item
                  icon="delete"
                  title="Reset Pomos"
                  onPress={() => {
                    Alert.alert(
                      "Attention !",
                      "Vous allez effacez tous vos Pomos. Pas de retour en arrière !",
                      [
                        {
                          text: "Réinitialiser",
                          onPress: () => {
                            setStorage(SK.pomoTypes, resetPomoTypes);
                            setSettingsMenuVisible(false);
                          },
                          style: "destructive",
                        },
                        { text: "Cancel" },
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
        <ExportImportModal
          modalVisible={exportImportVisible}
          closeModal={() => setExportImportVisible(false)}
          closeSettings={() => setSettingsMenuVisible(false)}
        />
      </Provider>
    </Screen>
  );
}
