import React, { Fragment, useContext } from "react";
import { StatusBar, View } from "react-native";
// react-native's SafeAreaView ignores Android edge-to-edge (mandatory since Expo 54), so the header slid under the status bar
import { useSafeAreaInsets } from "react-native-safe-area-context";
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
  const insets = useSafeAreaInsets();
  return (
    <Fragment>
      <View style={{ height: insets.top, backgroundColor: colors(theme).background }} />
      <View
        style={{ flex: 1, paddingBottom: insets.bottom, backgroundColor: colors(theme).black }}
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
      </View>
    </Fragment>
  );
}
