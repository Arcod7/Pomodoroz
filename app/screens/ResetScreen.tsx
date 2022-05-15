import React from "react";
import { View } from "react-native";
import { Button } from "react-native-paper";
import { setStorage } from "../config/storageAPI";
import SK from "../config/data/storageKeys";

const resetStorage = () => {
  setStorage(SK.dailyPomos, []).then(() =>
    setStorage(SK.pomoTypes, []).then(() =>
      setStorage(SK.iconsStored, []).then(() =>
        console.log("Storage has been reset")
      )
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
