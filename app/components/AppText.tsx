import React from "react";
import { StyleSheet, Text } from "react-native";

export default function AppText({ children, style = {} }) {
  return (
    <Text style={[styles.normal, style]} numberOfLines={1}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  normal: {
    fontFamily: "Roboto",
    fontSize: 18,
    color: "#000000",
  },
});
