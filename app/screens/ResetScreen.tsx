import React from "react";
import { View } from "react-native";
import { Button } from "react-native-paper";
import { setStorage } from "../config/storageAPI";
import {
  dailyPomosSK,
  iconsStoredSK,
  pomoTypesSK,
} from "../config/data/storageKeys";

const resetStorage = () => {
  setStorage(dailyPomosSK, []).then(() =>
    setStorage(pomoTypesSK, []).then(() =>
      setStorage(iconsStoredSK, []).then(() => console.log("reset storage"))
    )
  );
};

export default function ResetScreen() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Button onPress={resetStorage}>Reset Storage</Button>
    </View>
  );
}
