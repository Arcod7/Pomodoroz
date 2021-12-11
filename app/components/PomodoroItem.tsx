import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import colors from "../config/colors";
import Icon from "./Icon";

export default function PomodoroItem({ item, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.item, { backgroundColor: item.backgroundColor }]}
      onPress={onPress}
    >
      <Text style={styles.title}>{item.hour}</Text>
      <Icon
        name={item.iconName}
        size={60}
        color={colors.lightGrey}
        backgroundColor="#00000060"
      />
      <Text style={styles.title}>{item.label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    // flex: 1,
    height: 104,
    width: 104,
    borderRadius: 35,
    justifyContent: "space-between",
    alignItems: "center",
    padding: 1,
    backgroundColor: colors.lightGrey,
  },
  title: {
    color: colors.lightGrey,
  },
});
