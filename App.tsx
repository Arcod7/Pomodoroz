import React from "react";
import { Button, SafeAreaView, StyleSheet, Text, View } from "react-native";
import colors from "./app/config/colors";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "./app/screens/Home";
import Edit from "./app/screens/Edit";
import Select from "./app/screens/Select";
import routes from "./app/config/routes";
import Screen from "./app/components/Screen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Screen>
        <Stack.Navigator initialRouteName={routes.HOME}>
          <Stack.Screen
            name={routes.HOME}
            component={Home}
            initialParams={{ NUM_ITEMS: 5 }}
          />
          <Stack.Screen
            name={routes.EDIT}
            component={Edit}
            initialParams={{ title: "Edit your Pomodoro" }}
            options={({ route }) => ({ title: route.params.title })}
          />
          <Stack.Screen
            name={routes.SELECT}
            component={Select}
            initialParams={{ title: "Select A Pomodoro" }}
            options={({ route }) => ({ title: route.params.title })}
          />
        </Stack.Navigator>
      </Screen>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({});
