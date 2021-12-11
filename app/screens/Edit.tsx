import React from "react";
import { StyleSheet, View } from "react-native";
import AppText from "../components/AppText";
import colors from "../config/colors";

export default function PomodoroEdit({ navigation, route }) {
  return (
    <View style={styles.background}>
      <View style={styles.time}>
        <AppText style={{ color: colors.lightGrey }}>Time</AppText>
        <AppText>{route.params.hour}</AppText>
      </View>
      <View style={styles.description}>
        <AppText style={styles.viewDescription}>Description</AppText>
      </View>
      <View style={styles.tasks}>
        <AppText style={styles.viewDescription}>Tasks</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: colors.light,
    padding: 5,

    // padding: 10,
    // alignContent: "center",
  },
  time: {
    height: 100,
    backgroundColor: "#019684",
  },
  description: {
    height: 100,
    backgroundColor: "#440662",
  },
  tasks: {
    flex: 1,
    backgroundColor: "#141299",
  },
  viewDescription: { color: colors.lightGrey },
});
