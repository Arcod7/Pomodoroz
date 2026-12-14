import React, { useContext, useEffect, useRef, useState } from "react";
import { AppState, BackHandler } from "react-native";
import {
  dayDataPomos,
  getActiveItem,
  getSyncDailyData,
} from "../config/data/data";
import { readStorage, setStorage } from "../config/storageAPI";
import SK from "../config/data/storageKeys";
import {
  currentCompareHour,
  isItTheCurrentPomo,
} from "../config/date";
import { Provider } from "react-native-paper";
import ShowDay from "./ShowDay";
import CalendarModal from "./CalendarModal";
import { saveDayToHistory } from "../config/history";
import colors from "../config/colors";
import Home from "./Home";
import Drawer from "react-native-drawer";
import Screen from "../components/Screen";
import { ThemeContext } from "../../context-store/context";
// import { Restart } from "fiction-expo-restart";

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
  const { theme } = useContext(ThemeContext);

  const [dailyData, setDailyData] = useState(storedDailyData);
  const [calendarVisible, setCalendarVisible] = useState(false);
  useEffect(() => {
    saveDayToHistory(dailyData);
  }, [dailyData]);

  const reuseDay = (day) =>
    readStorage(SK.pomoTypes).then((pomoTypes) => {
      const newData = getSyncDailyData(
        dailyData.map((item) => ({
          ...item,
          pomoTypeId: day.find((s) => s.id == item.id)?.pomoType.id ?? 0,
        })),
        pomoTypes
      );
      setStorage(SK.dailyPomos, newData).then(() => setDailyData(newData));
    });

  function whatIsTheCurrentPomo() {
    readStorage(SK.dailyPomos).then((dataStored) => {
      let newData = dataStored.map((item) =>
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
  const _handleAppStateChange = (nextAppState) => {
    if (
      appState.current.match(/inactive|background/) &&
      nextAppState === "active"
    ) {
      whatIsTheCurrentPomo();
      setForeground(true);
      console.log("App has come to the foreground!");
    }
    if (nextAppState === "background") {
      setForeground(false);
      readStorage(SK.dailyPomos).then(saveDayToHistory);
    }
    appState.current = nextAppState;
  };
  useEffect(() => {
    const subs = AppState.addEventListener("change", _handleAppStateChange);
    return () => subs.remove();
  }, []);

  useEffect(() => {
    setTimeout(() => setForeground(true), 3000);
  }, []);

  useEffect(() => {
    const backAction = () => {
      if (drawerRef.current?._open) {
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
    readStorage(SK.preciseScroll).then((dataStored) => {
      if (dataStored == true) {
        setPreciseScroll(true);
      } else if (dataStored == false) {
        setPreciseScroll(false);
      }
    });
  }, []);

  const [inPause, setInPause] = useState(false);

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
              onCalendarPress={() => {
                drawerRef.current.close();
                setCalendarVisible(true);
              }}
              onPomoDrawerPress={(id) => {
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
          tweenHandler={(percent) => ({
            mainOverlay: { opacity: percent * 0.6 },
          })}
          tweenEasing="easeOutQuad"
        >
          <Home
            preciseScroll={preciseScroll}
            data={{ dailyData, setDailyData }}
            initialItemIndex={dailyData.findIndex(
              (i) => i.id == initialItem.id
            )}
            currentItemState={{ currentItemViewed, setCurrentItemViewed }}
            drawerScrollId={scrollId}
            drawerScroll={drawerScroll}
            drawerRef={drawerRef}
            // refreshing={refreshing}
            storedPomoTypes={storedPomoTypes}
            storedIcons={storedIcons}
            resetDay={resetDay}
            foreground={foreground}
            isSelectPomoVisible={isSelectPomoVisible}
            setSelectPomoVisible={(isVisible) => {
              setSelectPomoVisible(isVisible);
              return null;
            }}
            isMultipleSelection={isMultipleSelection}
            endMultipleSelection={() => {
              setSelectPomoVisible(false);
              setInSelection(false);
              setMultipleSelection(false);
              setSelectedPomosId([]);
              return null;
            }}
            selectedPomosId={selectedPomosId}
            inPause={inPause}
            setInPause={setInPause}
            whatIsTheCurrentPomo={whatIsTheCurrentPomo}
            setResetDay={setResetDay}
            setPreciseScroll={setPreciseScroll}
          />
        </Drawer>
        <CalendarModal
          isVisible={calendarVisible}
          onClose={() => setCalendarVisible(false)}
          onReuseDay={reuseDay}
        />
        {/* <ExportImportModal
          modalVisible={exportImportVisible}
          closeModal={() => setExportImportVisible(false)}
          closeSettings={() => setSettingsMenuVisible(false)}
        /> */}
      </Provider>
    </Screen>
  );
}
