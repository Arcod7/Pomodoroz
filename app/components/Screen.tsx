import React from "react";
import {
  StyleSheet,
  View,
  SafeAreaView,
  Platform,
  StatusBar,
} from "react-native";
// import { StatusBar } from "expo-status-bar";

import colors from "../config/colors";

export default function Screen({ children }: { children: any }) {
  return (
    <SafeAreaView style={styles.background}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>{children}</View>
      {/* <StatusBar style="auto" /> */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: colors.darkerGrey,
    padding: 5,
    // paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
    justifyContent: "center",
  },
  container: {
    flex: 1,
    backgroundColor: colors.darkGrey,
    // padding: 5,
    borderRadius: 10,
  },
});
