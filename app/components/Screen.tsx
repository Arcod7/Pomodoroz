import React from "react";
import { StyleSheet, View, SafeAreaView } from "react-native";
import { StatusBar } from "expo-status-bar";

import colors from "../config/colors";

export default function Screen({ children }: { children: any }) {
  return (
    <SafeAreaView style={styles.background}>
      <View style={styles.container}>{children}</View>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.dark,
    padding: 10,
    borderRadius: 44 / 2,
  },
  background: {
    flex: 1,
    backgroundColor: colors.primary,
    padding: 10,
    paddingTop: 50,
    justifyContent: "center",
  },
});
