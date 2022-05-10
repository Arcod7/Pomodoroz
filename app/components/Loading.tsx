import React from "react";
import { View } from "react-native";
import colors from "../config/colors";
import AppText from "./AppText";

export default function Loading() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors().primary,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <AppText style={{ fontWeight: "bold", fontSize: 40 }} numberOfLines={2}>
        Welcome
      </AppText>
    </View>
  );
}
