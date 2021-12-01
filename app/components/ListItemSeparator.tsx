import React from "react";
import { StyleSheet, View } from "react-native";
import colors from "../config/colors";

function ListItemSeparator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  separator: {
    width: "80%",
    height: 1,
    backgroundColor: colors.black,
    alignSelf: "center",
  },
});

export default ListItemSeparator;
