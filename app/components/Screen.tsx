import React, { useContext } from "react";
import { SafeAreaView, Platform, StatusBar } from "react-native";
import { ThemeContext } from "../../context-store/context";
import colors from "../config/colors";
// import { StatusBar } from "expo-status-bar";

export default function Screen({
  children,
  onLayout,
  inPause = false,
}: {
  children: any;
  onLayout: () => void;
  inPause: boolean;
}) {
  const { theme } = useContext(ThemeContext);
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: colors(theme).background }}
      onLayout={onLayout}
    >
      <StatusBar
        barStyle={
          theme === "light"
            ? inPause
              ? "light-content"
              : "dark-content"
            : inPause
            ? "dark-content"
            : "light-content"
        }
        backgroundColor={
          inPause ? colors(theme).secondary : colors(theme).background
        }
      />
      {children}
      {/* <StatusBar style="auto" /> */}
    </SafeAreaView>
  );
}
