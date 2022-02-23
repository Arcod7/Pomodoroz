import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View } from "react-native";
import LoadingScreen from "../screens/LoadingScreen";
import { Button } from "react-native-paper";
import { readStorage, setStorage } from "../config/storageAPI";
import {
  dailyPomosSK,
  iconsStoredSK,
  pomoTypesSK,
} from "../config/data/storageKeys";

const Stack = createNativeStackNavigator();

const resetStorage = () => {
  setStorage(dailyPomosSK, []).then(() =>
    setStorage(pomoTypesSK, []).then(() =>
      setStorage(iconsStoredSK, []).then(() => console.log("reset storage"))
    )
  );
};

function FirstScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Button onPress={resetStorage}>Reset Storage</Button>
      <Button onPress={() => navigation.navigate("LoadingScreen")}>
        Launch App
      </Button>
    </View>
  );
}

export default function ResetScreen() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="First Screen" component={FirstScreen} />
        <Stack.Screen name="LoadingScreen" component={LoadingScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
