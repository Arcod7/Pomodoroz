import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import colors from "../config/colors";
import AppText from "./AppText";

function PomoHour({ hour, onPress, backgroundColor }) {
  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor }]}
      onPress={onPress}
    >
      <AppText style={styles.text}>
        {hour.length == 4 || hour.length == 5 ? hour : hour + "00"}
      </AppText>
      <AppText style={[styles.text, { alignSelf: "center" }]}>{"-"}</AppText>
      <AppText style={styles.text}>
        {hour.length == 2
          ? hour.slice(0, 2) + 25
          : hour.length == 3
          ? hour.slice(0, 3) + 25
          : hour.length == 4
          ? hour.slice(0, 2) + 55
          : hour.slice(0, 3) + 55}
      </AppText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: 15,
    backgroundColor: colors.darkGrey + "50",
    padding: 7,
    borderRadius: 10,
  },
  text: {
    color: colors.secondary,
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default PomoHour;
