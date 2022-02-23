import React, { useEffect, useRef, useState } from "react";
import { LogBox } from "react-native";
import Loading from "../components/Loading";
import {
  resetDayDataPomos,
  resetPomoTypes,
  resetIconsData,
} from "../config/data/data";
import {
  dailyPomosSK,
  iconsStoredSK,
  pomoTypesSK,
} from "../config/data/storageKeys";
import { readStorage, setStorage } from "../config/storageAPI";
import { deeplyClone } from "../config/utils";
import Navigator from "./Navigator";

LogBox.ignoreLogs([
  "Non-serializable values were found in the navigation state",
  "componentWillReceiveProps has been renamed, and is not recommended for use.",
  "componentWillMount has been renamed, and is not recommended for use.",
  "Can't perform a React state update on an unmounted component",
]);
export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const dailyDataLoad = useRef([]);
  const pomoTypesLoad = useRef([]);
  const iconsStoredLoad = useRef([]);

  function initReadStorage() {
    readStorage(dailyPomosSK).then(dailyDataStored => {
      readStorage(pomoTypesSK).then(pomoTypesDataStored => {
        readStorage(iconsStoredSK).then(iconsDataStored => {
          if (pomoTypesDataStored.length == 0) {
            pomoTypesLoad.current = deeplyClone(resetPomoTypes);
            setStorage(pomoTypesSK, pomoTypesLoad.current);
          } else {
            pomoTypesLoad.current = pomoTypesDataStored;
          }

          if (dailyDataStored.length == 0) {
            dailyDataStored = deeplyClone(resetDayDataPomos);
            setStorage(dailyPomosSK, dailyDataStored);
          }
          var newDailyData = dailyDataStored.map(item => ({
            ...item,
            pomoType: pomoTypesLoad.current.find(i => i.id == item.pomoTypeId),
          }));

          dailyDataLoad.current = newDailyData;

          if (iconsDataStored.length == 0) {
            iconsStoredLoad.current = deeplyClone(resetIconsData);
            setStorage(iconsStoredSK, iconsStoredLoad.current);
          } else {
            iconsStoredLoad.current = iconsDataStored;
          }

          setTimeout(() => setLoading(false), 100);
        });
      });
    });
  }

  useEffect(() => {
    initReadStorage();
  }, []);

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <Navigator
          storedDailyData={dailyDataLoad.current}
          storedPomoTypes={pomoTypesLoad.current}
          storedIcons={iconsStoredLoad.current}
        />
      )}
    </>
  );
}
