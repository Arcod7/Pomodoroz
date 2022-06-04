import React from "react";
import { View } from "react-native";
import { Button } from "react-native-paper";
import { setStorage } from "../config/storageAPI";
import SK from "../config/data/storageKeys";

const resetStorage = () => {
  setStorage(SK.dailyPomos, []);
  setStorage(SK.pomoTypes, []);
  setStorage(SK.iconsStored, []);
  setStorage(SK.dayProgressionVisible, true);
  setStorage(SK.language, "english");
  setStorage(SK.preciseScroll, false);
  setStorage(SK.theme, "light");
  setStorage(SK.userName, "");
  console.log("Storage has been reset");
};

export default function ResetScreen() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Button onPress={resetStorage}>Reset Storage</Button>
    </View>
  );
}
