import React from "react";
import { StyleSheet, View, TouchableOpacity } from "react-native";
import AppButton from "../components/AppButton";
import AppText from "../components/AppText";
import { PomodoroHomeDetails } from "../components/PomodoroItem";
import Screen from "../components/Screen";
import colors from "../config/colors";
import { date, today } from "../config/date";
import { initialData } from "../config/data";

export default function Home() {
  //* HERE'S THE RETURN
  return (
    <Screen>
      <View style={styles.headerContainer}>
        <AppButton
          iconName="menu"
          onPress={() => console.log("Menu pressed")}
        />
        <View style={{ flex: 1, flexDirection: "column" }}>
          <AppText style={styles.appName}>Pomodoroz</AppText>
          <TouchableOpacity onPress={() => console.log(today)}>
            <AppText style={styles.dateText}>{date}</AppText>
          </TouchableOpacity>
        </View>
        <AppButton
          iconName="dots-vertical"
          onPress={() => console.log("Settings pressed")}
        />
      </View>

      <View style={styles.currentPom}>
        <PomodoroHomeDetails item={initialData[0]} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  appName: {
    alignSelf: "center",
    fontSize: 22,
  },
  headerContainer: {
    height: 70,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  dateText: {
    fontSize: 18,
    alignSelf: "center",
    textDecorationLine: "underline",
  },
  currentPom: {
    flex: 1,
    // height: "40%",
    // width: "100%",
    // padding: 5,
  },
});
