import React, { useEffect, useRef, useState } from "react";
import { LogBox } from "react-native";
import Loading from "../components/Loading";
import {
  resetDayDataPomos,
  resetPomoTypes,
  resetIconsData,
} from "../config/data/data";
import SK from "../config/data/storageKeys";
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
    readStorage(SK.dailyPomos).then(dailyDataStored => {
      readStorage(SK.pomoTypes).then(pomoTypesDataStored => {
        readStorage(SK.iconsStored).then(iconsDataStored => {
          if (pomoTypesDataStored.length == 0) {
            pomoTypesLoad.current = deeplyClone(resetPomoTypes);
            setStorage(SK.pomoTypes, pomoTypesLoad.current);
          } else {
            pomoTypesLoad.current = pomoTypesDataStored;
          }

          if (dailyDataStored.length == 0) {
            dailyDataStored = deeplyClone(resetDayDataPomos);
            setStorage(SK.dailyPomos, dailyDataStored);
          }
          var newDailyData = dailyDataStored.map(item => ({
            ...item,
            pomoType: pomoTypesLoad.current.find(i => i.id == item.pomoTypeId),
          }));

          dailyDataLoad.current = newDailyData;

          if (iconsDataStored.length == 0) {
            iconsStoredLoad.current = deeplyClone(resetIconsData);
            setStorage(SK.iconsStored, iconsStoredLoad.current);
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
