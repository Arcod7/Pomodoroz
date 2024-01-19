import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { LogBox } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import Navigator from "./Navigator";
import { readStorage, setStorage } from "../config/storageAPI";
import SK from "../config/data/storageKeys";
import { deeplyClone } from "../config/utils";
import {
  dayDataPomos,
  getSyncDailyData,
  resetDayDataPomos,
  resetIconsData,
  resetPomoTypes,
} from "../config/data/data";
import { ThemeContext } from "../../context-store/context";
import Test from "../test/Test";

LogBox.ignoreLogs([
  "Non-serializable values were found in the navigation state",
  "componentWillReceiveProps has been renamed, and is not recommended for use.",
  "componentWillMount has been renamed, and is not recommended for use.",
  "Can't perform a React state update on an unmounted component",
]);

export default function AppSplashScreen({ version = "0.0.0" }) {
  const { language } = useContext(ThemeContext);
  const [appIsReady, setAppIsReady] = useState(false);

  const dailyDataLoad = useRef([]);
  const pomoTypesLoad = useRef([]);
  const iconsStoredLoad = useRef([]);

  useEffect(() => {
    async function prepare() {
      try {
        // Keep the splash screen visible while we fetch resources
        await SplashScreen.preventAutoHideAsync();

        // Pre-load fonts, make any API calls you need to do here
        //? await Font.loadAsync(Entypo.font);

        // Artificially delay for two seconds to simulate a slow loading
        // experience. Please remove this if you copy and paste the code!
        await new Promise(resolve => {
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
                var newDailyData = getSyncDailyData(
                  dailyDataStored,
                  pomoTypesLoad.current
                );

                dailyDataLoad.current = newDailyData;

                if (iconsDataStored.length == 0) {
                  iconsStoredLoad.current = deeplyClone(resetIconsData);
                  setStorage(SK.iconsStored, iconsStoredLoad.current);
                } else {
                  iconsStoredLoad.current = iconsDataStored;
                }

                setTimeout(resolve, 10);
              });
            });
          });
        });
      } catch (e) {
        console.warn(e);
      } finally {
        // Tell the application to render
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) {
      // This tells the splash screen to hide immediately! If we call this after
      // `setAppIsReady`, then we may see a blank screen while the app is
      // loading its initial state and rendering its first pixels. So instead,
      // we hide the splash screen once we know the root view has already
      // performed layout.
      await SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  if (!appIsReady) {
    return null;
  }

  return (
    <>
      {appIsReady && (
        <Navigator
          version={version}
          onLayout={onLayoutRootView}
          storedDailyData={dailyDataLoad.current}
          storedPomoTypes={pomoTypesLoad.current}
          storedIcons={iconsStoredLoad.current}
        />
      )}
    </>
  );
}
