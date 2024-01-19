import React from "react";
import { Platform, StyleSheet, Text } from "react-native";

export default function AppText({
  children,
  style = {},
  adjustsFontSizeToFit = false,
  numberOfLines = 1,
}) {
  return (
    <Text
      style={[styles.normal, style]}
      numberOfLines={numberOfLines}
      adjustsFontSizeToFit={adjustsFontSizeToFit}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  normal: {
    fontFamily: Platform.OS === "android" ? "Roboto" : "Avenir",
    fontSize: 18,
    color: "#000000",
  },
});
