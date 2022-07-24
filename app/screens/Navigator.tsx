import React, { useContext, useEffect, useRef, useState } from "react";
import { Alert, AppState, BackHandler, Linking, View } from "react-native";
import {
  dayDataPomos,
  getActiveItem,
  resetDayDataPomos,
  resetPomoTypes,
} from "../config/data/data";
import { readStorage, setStorage } from "../config/storageAPI";
import SK from "../config/data/storageKeys";
import {
  currentCompareHour,
  currentHour,
  isItTheCurrentPomo,
  renderLeftHour,
} from "../config/date";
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
// import { Restart } from "fiction-expo-restart";
import Hour from "../components/Hour";

//? https://raw.githubusercontent.com/oblador/react-native-vector-icons/master/glyphmaps/MaterialCommunityIcons.json

const paypalUrl = "https://www.paypal.me/antoineESMAN/";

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
  const { theme, setTheme, language, setLanguage } = useContext(ThemeContext);
  const handleThemeChange = () => {
    setStorage(SK.theme, theme === "light" ? "dark" : "light").then(() =>
      setTheme(theme === "light" ? "dark" : "light")
    );
  };
  const handleLanguageChange = () => {
    let newLanguage = language === "english" ? "french" : "english";
    setStorage(SK.language, newLanguage);
    setLanguage(newLanguage);
  };

  const [dailyData, setDailyData] = useState(storedDailyData);

  const [settingsMenuVisible, setSettingsMenuVisible] = useState(false);
  const [exportImportVisible, setExportImportVisible] = useState(false);

  const [compteur, setCompteur] = useState(5);

  function whatIsTheCurrentPomo() {
    readStorage(SK.dailyPomos).then(dataStored => {
      let newData = dataStored.map(item =>
        isItTheCurrentPomo(item.hour)
          ? { ...item, active: true }
          : { ...item, active: false }
      );
      setStorage(SK.dailyPomos, newData).then(() => setDailyData(newData));
    });
  }

  useEffect(() => {
    whatIsTheCurrentPomo();
    var previousTime = "";
    const interval = setInterval(() => {
      if (previousTime != currentCompareHour()) {
        whatIsTheCurrentPomo();
      }
      previousTime = currentCompareHour();
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const drawerRef = useRef(null);
  const firstItemIndex = getActiveItem(dailyData).id;
  const initialItem = dailyData[firstItemIndex];
  const [currentItemViewed, setCurrentItemViewed] = useState(initialItem);

  const [scrollId, setScrollId] = useState(firstItemIndex);
  const [drawerScroll, setDrawerScroll] = useState(false);

  const [resetDay, setResetDay] = useState(false);

  const [foreground, setForeground] = useState(false);
  const appState = useRef(AppState.currentState);
  const _handleAppStateChange = nextAppState => {
    if (
      appState.current.match(/inactive|background/) &&
      nextAppState === "active"
    ) {
      // Restart();
      // readStorage(SK.dailyPomos).then(dataStored => {
      //   // setDailyData(dataStored);
      //   // setTimeout(() => setDailyData(dataStored), 5000);
      //   dataStored.forEach((element, index) => {
      //     if (!deepEqual(element, dailyData[index])) {
      //       console.log("AAAAAAAAAAAAAAAAAAAA");
      //       console.log(
      //         element.hour,
      //         element.pomoTypeId,
      //         element.pomoType.iconName
      //       );
      //       console.log(
      //         "dailyData :",
      //         dailyData[index].hour,
      //         dailyData[index].pomoTypeId,
      //         dailyData[index].pomoType.iconName
      //       );

      //       setTimeout(() => Restart(), 1000);
      //     }
      //   });
      // });
      whatIsTheCurrentPomo();
      setForeground(true);
      console.log("App has come to the foreground!");
    }
    if (
      // appState.current.match(/inactive|background/) &&
      nextAppState === "background"
    ) {
      setForeground(false);
    }
    appState.current = nextAppState;
  };
  useEffect(() => {
    AppState.addEventListener("change", _handleAppStateChange);
    return () => {
      AppState.removeEventListener("change", _handleAppStateChange);
    };
  }, []);

  useEffect(() => {
    setTimeout(() => setForeground(true), 3000);
  }, []);

  useEffect(() => {
    const backAction = () => {
      if (drawerRef.current._open) {
        drawerRef.current.close();
      } else {
        BackHandler.exitApp();
      }
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);

  const [preciseScroll, setPreciseScroll] = useState(false);
  useEffect(() => {
    readStorage(SK.preciseScroll).then(dataStored => {
      if (dataStored) {
        setPreciseScroll(dataStored);
      }
    });
  }, []);

  const [dayProgressionVisible, setDayProgressionVisible] = useState(true);
  useEffect(() => {
    readStorage(SK.dayProgressionVisible).then(dataStored => {
      if (!dataStored) {
        setDayProgressionVisible(dataStored);
      }
    });
  }, []);

  const [barWidth, setBarWidth] = useState(0.5);
  const [inPause, setInPause] = useState(false);

  const getWidthFromHours = (pomoHour: string) => {
    let minutes = parseInt(currentHour().slice(-2));
    if (parseInt(pomoHour.slice(-2)) != 0) {
      minutes -= 30;
    }
    const width = minutes / 25;
    return width > 1 ? 1 : width;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      readStorage(SK.dailyPomos).then(dataStored => {
        const newBarWidth = getWidthFromHours(
          renderLeftHour(getActiveItem(dataStored).hour)
        );
        setBarWidth(newBarWidth);
        setInPause(newBarWidth >= 1 || newBarWidth < 0);
      });
    }, 2000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  const handleDonate = () => {
    console.log(compteur);
    const money = compteur == Infinity ? 69 : compteur;
    const url = paypalUrl + money.toString();
    Linking.canOpenURL(url).then(supported => {
      if (supported) {
        Linking.openURL(url);
      } else {
        console.log("Don't know how to open URI: " + url);
      }
    });
  };

  const [isMultipleSelection, setMultipleSelection] = useState(false);
  const [selectedPomosId, setSelectedPomosId] = useState([]);
  const [inSelection, setInSelection] = useState(false);
  const [isSelectPomoVisible, setSelectPomoVisible] = useState(false);

  return (
    <Screen onLayout={onLayout} inPause={inPause}>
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
                }, 50);
              }}
              currentItemId={currentItemViewed.id}
              selectedPomosId={selectedPomosId}
              setSelectedPomosId={(selectedPomosId: Array<number>) =>
                setSelectedPomosId(selectedPomosId)
              }
              onSubmit={() => setMultipleSelection(true)}
              inSelection={inSelection}
              setInSelection={(inSelection: boolean) =>
                setInSelection(inSelection)
              }
            />
          }
          tapToClose
          negotiatePan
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
              <DayProgressionBar
                hour={currentItemViewed.hour}
                color={colors(theme).primary}
                visible={dayProgressionVisible}
              />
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
              <Hour color={colors(theme).onSurface} />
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
              >
                <Menu.Item
                  icon={
                    theme === "light"
                      ? require("../assets/Icons/lightTheme.png")
                      : require("../assets/Icons/darkTheme.png")
                  }
                  onPress={handleThemeChange}
                  title={
                    theme === "light"
                      ? language == "french"
                        ? "Thème Clair"
                        : "Light theme"
                      : language == "french"
                      ? "Thème Sombre"
                      : "Dark Theme"
                  }
                />

                <Menu.Item
                  icon="restart"
                  title={
                    language == "french" ? "Vider la journée" : "Clear Day"
                  }
                  onPress={() => {
                    Alert.alert(
                      "Attention !",
                      language == "french"
                        ? "Vous êtes sur le point de vider votre journée. Pas de retour en arrière !"
                        : "This will clear the day. No turning back !",
                      [
                        { text: language == "french" ? "Annuler" : "Cancel" },
                        {
                          text:
                            language == "french" ? "Réinitialiser" : "Reset",
                          onPress: () => {
                            setDailyData(deeplyClone(resetDayDataPomos));
                            setStorage(SK.dailyPomos, resetDayDataPomos);
                            setTimeout(() => whatIsTheCurrentPomo(), 1000);
                            setSettingsMenuVisible(false);
                            setResetDay(true);
                            setTimeout(() => setResetDay(false), 20);
                          },
                          style: "destructive",
                        },
                      ],
                      { cancelable: true }
                    );
                  }}
                />
                <Menu.Item
                  icon="export"
                  onPress={() => setExportImportVisible(true)}
                  title={
                    language == "french" ? "Exporter/Importer" : "Export/Import"
                  }
                />
                <Menu.Item
                  icon="account-voice"
                  onPress={handleLanguageChange}
                  title={language == "french" ? "Français" : "English"}
                />
                <Menu.Item
                  icon={preciseScroll ? "speedometer-slow" : "speedometer"}
                  onPress={() => {
                    setStorage(SK.preciseScroll, !preciseScroll).then(() =>
                      setPreciseScroll(!preciseScroll)
                    );
                  }}
                  title={
                    language == "french" ? "Scroll précis" : "Precise Scroll"
                  }
                />
                <Menu.Item
                  icon={
                    dayProgressionVisible ? "progress-check" : "progress-close"
                  }
                  onPress={() => {
                    setStorage(
                      SK.dayProgressionVisible,
                      !dayProgressionVisible
                    ).then(() =>
                      setDayProgressionVisible(!dayProgressionVisible)
                    );
                  }}
                  title={
                    language == "french"
                      ? "Suivi de la journée"
                      : "Day Progression"
                  }
                />
                <Menu.Item
                  icon="delete"
                  title={
                    language == "french" ? "Effacer les Pomos" : "Reset Pomos"
                  }
                  onPress={() => {
                    Alert.alert(
                      "Attention !",
                      language == "french"
                        ? "Vous êtes sur le point de supprimez tous vos Pomos. Pas de retour en arrière !"
                        : "You're about to delete all your Pomos. No turning back !",
                      [
                        { text: language == "french" ? "Annuler" : "Cancel" },
                        {
                          text: language == "french" ? "Supprimer" : "Delete",
                          onPress: () => {
                            Alert.alert(
                              language == "french" ? "Vraiment ?" : "Really ?",
                              "",
                              [
                                { text: "No" },
                                {
                                  text: "Yes",
                                  onPress: () => {
                                    setStorage(SK.pomoTypes, resetPomoTypes);
                                    setSettingsMenuVisible(false);
                                  },
                                },
                              ]
                            );
                          },
                          style: "destructive",
                        },
                      ],
                      { cancelable: true }
                    );
                  }}
                />
                <Divider />
                <Menu.Item
                  icon="piggy-bank"
                  onPress={() => {
                    setCompteur(compteur ** 2);
                    Alert.alert("Tu me dois " + compteur + "€.", "", [
                      { text: "Ok", onPress: handleDonate },
                    ]);
                  }}
                  title={language == "french" ? "Fais un don !" : "Donate !"}
                />
              </Menu>
            </View>
            <PomoHour
              hour={currentItemViewed.hour}
              inPause={inPause}
              barWidth={barWidth}
            />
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
            foreground={foreground}
            isSelectPomoVisible={isSelectPomoVisible}
            setSelectPomoVisible={isVisible => setSelectPomoVisible(isVisible)}
            isMultipleSelection={isMultipleSelection}
            endMultipleSelection={() => {
              setSelectPomoVisible(false);
              setInSelection(false);
              setMultipleSelection(false);
              setSelectedPomosId([]);
            }}
            selectedPomosId={selectedPomosId}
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
