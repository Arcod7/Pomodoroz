import React from "react";
import { SafeAreaView, Platform, StatusBar } from "react-native";
// import { StatusBar } from "expo-status-bar";

export default function Screen({ children }: { children: any }) {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" />
      {children}
      {/* <StatusBar style="auto" /> */}
    </SafeAreaView>
  );
}
