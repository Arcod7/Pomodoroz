import React, { Fragment, useContext } from "react";
import { SafeAreaView, StatusBar } from "react-native";
import { ThemeContext } from "../../context-store/context";
import colors from "../config/colors";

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
    <Fragment>
      <SafeAreaView style={{ flex: 0, backgroundColor: colors(theme).background }} />
      <SafeAreaView
        style={{ flex: 1, backgroundColor: colors(theme).black }}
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
    </Fragment>
  );
}
