import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import colors from "../config/colors";

type Item = {
  id: number;
  hour: string;
  label: string;
  iconName: string;
};

export default function ListItem({
  item,
  onPress,
}: {
  item: Item;
  onPress: Function;
}) {
  return (
    <TouchableOpacity style={styles.item} onPress={onPress}>
      <Text style={styles.title}>{item.hour}</Text>
      <MaterialCommunityIcons name={item.iconName} size={30} color="white" />
      <Text style={styles.title}>{item.label}</Text>
      <Text style={styles.title}>{item.id}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: colors.darkerDark,
    height: 70,
    justifyContent: "space-around",
    alignItems: "center",
    padding: 20,
    borderRadius: 22 / 2,
  },
  title: {
    color: colors.lightGrey,
  },
});
