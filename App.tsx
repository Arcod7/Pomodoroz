import React from "react";
import { StyleSheet } from "react-native";
import colors from "./app/config/colors";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "./app/screens/Home";
import Edit from "./app/screens/Edit";
import routes from "./app/config/routes";

import { LogBox } from "react-native";
LogBox.ignoreLogs([
  "Non-serializable values were found in the navigation state",
]);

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

export default function App() {
  // var date = new Date();
  // console.log(date.getDay());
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
          initialParams={{}}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={routes.EDIT}
          component={Edit}
          initialParams={{
            title: "Edit your Pomodoro",
            iconName: "email",
          }}
          options={{ headerShown: false }}
          //   ({ navigation, route }) => ({
          //   headerLeft: () => (
          //     <View
          //       style={{
          //         flex: 1,
          //         flexDirection: "row",
          //         alignItems: "center",
          //       }}
          //     >
          //       <AppButton
          //         style={{
          //           width: 50,
          //           height: 50,
          //           justifyContent: "center",
          //           alignItems: "center",
          //         }}
          //         onPress={() => navigation.goBack()}
          //       >
          //         <Icon name="arrow-left" color={colors.black} size={60} />
          //       </AppButton>
          //       <AppPicker
          //         selectedItem={category}
          //         onSelectItem={item => setCategory(item)}
          //         items={data}
          //         baseItem={baseEditItem}
          //         width="65%"
          //       />
          //     </View>
          //     // <Title
          //     //   title={route.params.title}
          //     //   iconName={route.params.iconName}
          //     //   iconBackgroundColor={route.params.iconBackgroundColor}
          //     //   navigation={navigation}
          //     // />
          //   ),
          //   headerTitleAlign: "center",
          //   headerRight: () => (
          //     <TouchableOpacity
          //       onPress={() => console.log(category.label)}
          //       style={{
          //         width: 50,
          //         height: 50,
          //       }}
          //     >
          //       <Icon
          //         name="check"
          //         color="greenyellow"
          //         backgroundColor="#00000040"
          //         size={50}
          //       />
          //     </TouchableOpacity>
          //   ),
          // })}
          // // ({ route }) => ({ title: route.params.title })
        />
      </Stack.Navigator>
      {/* </Screen> */}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({});
