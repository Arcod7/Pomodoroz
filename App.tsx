import React, { useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import colors from "./app/config/colors";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "./app/screens/Home";
import Edit from "./app/screens/Edit";
import routes from "./app/config/routes";
import Screen from "./app/components/Screen";
import Icon from "./app/components/Icon";
import AppPicker from "./app/components/AppPicker";
import AppButton from "./app/components/AppButton";

const Stack = createNativeStackNavigator();

// function Title({
//   title = "No Title",
//   iconName = "email",
//   iconBackgroundColor = "red",
//   navigation,
// }) {
//   return (
//     <TouchableOpacity
//       style={{
//         backgroundColor: colors.primary,
//         flex: 1,
//         flexDirection: "row",
//       }}
//       onPress={() =>
//         navigation.navigate(routes.SELECT, {
//           message: "HI AGAIN BROTHER",
//         })
//       }
//     >
//       <Icon
//         name={iconName}
//         size={45}
//         backgroundColor={iconBackgroundColor}
//         color="white"
//       />
//       <AppText style={{ color: colors.lightGrey, marginLeft: 15 }}>
//         {title}
//       </AppText>
//     </TouchableOpacity>
//   );
// }

const initialData = [
  {
    backgroundColor: "rgb(255, 128, 0)",
    iconName: "desktop-mac-dashboard",
    id: 0,
    label: "Programmation",
  },
  {
    backgroundColor: "rgb(191, 64, 63)",
    iconName: "dumbbell",
    id: 1,
    label: "Sport",
  },
  {
    backgroundColor: "rgb(137, 60, 137)",
    iconName: "shower-head",
    id: 2,
    label: "Douche",
  },
  {
    backgroundColor: "rgb(63, 63, 191)",
    iconName: "piano",
    id: 3,
    label: "Piano",
  },
  {
    backgroundColor: "rgb(0, 127, 255)",
    iconName: "cube-outline",
    id: 4,
    label: "Minecraft",
  },
];
const baseEditItem = {
  backgroundColor: "#00000010",
  iconName: "apps",
  id: -1,
  label: "Choose",
};

export default function App() {
  const [category, setCategory] = useState(baseEditItem);
  const [data, setData] = useState(initialData);

  return (
    <NavigationContainer>
      {/* <Screen> */}
      <Stack.Navigator
        initialRouteName={routes.HOME}
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
        }}
      >
        <Stack.Screen
          name={routes.HOME}
          component={Home}
          initialParams={{ NUM_ITEMS: 8 }}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={routes.EDIT}
          component={Edit}
          initialParams={{ title: "Edit your Pomodoro", iconName: "email" }}
          options={({ navigation, route }) => ({
            headerLeft: () => (
              <View
                style={{
                  flex: 1,
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <AppButton
                  style={{
                    width: 50,
                    height: 50,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                  onPress={() => navigation.goBack()}
                >
                  <Icon name="arrow-left" color={colors.black} size={60} />
                </AppButton>
                <AppPicker
                  selectedItem={category}
                  onSelectItem={item => setCategory(item)}
                  items={data}
                  baseItem={baseEditItem}
                  width="65%"
                />
              </View>
              // <Title
              //   title={route.params.title}
              //   iconName={route.params.iconName}
              //   iconBackgroundColor={route.params.iconBackgroundColor}
              //   navigation={navigation}
              // />
            ),
            headerTitleAlign: "center",
            headerRight: () => (
              <TouchableOpacity
                onPress={() => console.log(category.label)}
                style={{
                  width: 50,
                  height: 50,
                }}
              >
                <Icon
                  name="check"
                  color="greenyellow"
                  backgroundColor="#00000040"
                  size={50}
                />
              </TouchableOpacity>
            ),
          })}
          // ({ route }) => ({ title: route.params.title })
        />
      </Stack.Navigator>
      {/* </Screen> */}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({});
