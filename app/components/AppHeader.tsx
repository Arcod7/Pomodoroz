import React, { useContext, useEffect, useState } from "react";
import DayProgressionBar from "./DayProgressionBar";
import { Alert, BackHandler, Linking, TouchableOpacity, View } from "react-native";
import colors from "../config/colors";
import { ThemeContext } from "../../context-store/context";
import GestureRecognizer from "react-native-swipe-gestures";
import AppButton from "./AppButton";
import Hour from "./Hour";
import { Divider, Menu } from "react-native-paper";
import { readStorage, setStorage } from "../config/storageAPI";
import SK from "../config/data/storageKeys";
import {
  getActiveItem,
  paypalUrl,
  resetDayDataPomos,
  resetPomoTypes,
} from "../config/data/data";
import { currentHour, renderLeftHour } from "../config/date";
import PomoHour from "./PomoHour";
import { deeplyClone } from "../config/utils";

export default function AppHeader({
  currentItemViewed,
  drawerRef,
  preciseScroll,
  setPreciseScroll,
  inPause,
  setInPause,
  setDailyData,
  whatIsTheCurrentPomo,
  setResetDay,
  scrollToActivePomo,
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

  const [settingsMenuVisible, setSettingsMenuVisible] = useState(false);
  useEffect(() => {
    if (!settingsMenuVisible) return;
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      setSettingsMenuVisible(false);
      return true;
    });
    return () => sub.remove();
  }, [settingsMenuVisible]);
  const [exportImportVisible, setExportImportVisible] = useState(false);

  const [dayProgressionVisible, setDayProgressionVisible] = useState(true);
  useEffect(() => {
    readStorage(SK.dayProgressionVisible).then((dataStored) => {
      if (!dataStored) {
        setDayProgressionVisible(dataStored);
      }
    });
  }, []);

  const [barWidth, setBarWidth] = useState(0.5);

  const [compteur, setCompteur] = useState(5);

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
      readStorage(SK.dailyPomos).then((dataStored) => {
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
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        console.log("Don't know how to open URI: " + url);
      }
    });
  };

  return (
    <View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          paddingHorizontal: 5,
          height: 60,
          backgroundColor: colors(theme).surface(4)!,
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
        <TouchableOpacity onPress={scrollToActivePomo}>
          <Hour color={colors(theme).onSurface} />
        </TouchableOpacity>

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
            leadingIcon={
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
            leadingIcon="restart"
            title={language == "french" ? "Vider la journée" : "Clear Day"}
            onPress={() => {
              setSettingsMenuVisible(false);
              Alert.alert(
                "Attention !",
                language == "french"
                  ? "Vous êtes sur le point de vider votre journée. Pas de retour en arrière !"
                  : "This will clear the day. No turning back !",
                [
                  { text: language == "french" ? "Annuler" : "Cancel" },
                  {
                    text: language == "french" ? "Réinitialiser" : "Reset",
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
          {/* <Menu.Item
                  leadingIcon="export"
                  onPress={() => setExportImportVisible(true)}
                  title={
                    language == "french" ? "Exporter/Importer" : "Export/Import"
                  }
                /> */}
          <Menu.Item
            leadingIcon="account-voice"
            onPress={handleLanguageChange}
            title={language == "french" ? "Français" : "English"}
          />
          <Menu.Item
            leadingIcon={preciseScroll ? "speedometer-slow" : "speedometer"}
            onPress={() => {
              setStorage(SK.preciseScroll, !preciseScroll).then(() =>
                setPreciseScroll(!preciseScroll)
              );
            }}
            title={language == "french" ? "Scroll précis" : "Precise Scroll"}
          />
          <Menu.Item
            leadingIcon={
              dayProgressionVisible ? "progress-check" : "progress-close"
            }
            onPress={() => {
              setStorage(SK.dayProgressionVisible, !dayProgressionVisible).then(
                () => setDayProgressionVisible(!dayProgressionVisible)
              );
            }}
            title={
              language == "french" ? "Suivi de la journée" : "Day Progression"
            }
          />
          <Menu.Item
            leadingIcon="delete"
            title={language == "french" ? "Effacer les Pomos" : "Reset Pomos"}
            onPress={() => {
              setSettingsMenuVisible(false);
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
            leadingIcon="piggy-bank"
            onPress={() => {
              setSettingsMenuVisible(false);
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
  );
}
