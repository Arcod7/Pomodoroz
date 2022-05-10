import React, { useContext, useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { ThemeContext } from "../../context-store/context";
import colors from "../config/colors";
import { currentHour } from "../config/date";
import AppText from "./AppText";

const getDayProgressionBarWidth = (hour: string) =>
  Math.round(
    ((parseInt(hour.slice(0, 2)) + (hour.slice(-2) == "30" ? 0.5 : 0)) / 24) *
      100
  ) + "%";

export default function DayProgressionBar({ hour = "" }) {
  const { theme } = useContext(ThemeContext);
  const [currentHourHeader, setCurrentHourHeader] = useState(currentHour());
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHourHeader(currentHour());
    }, 1000);
    return () => clearInterval(interval); // This represents the unmount function, in which you need to clear your interval to prevent memory leaks.
  }, []);

  const [barWidth, setBarWidth] = useState("10%");
  useEffect(() => {
    setBarWidth(getDayProgressionBarWidth(hour));
  }, [hour]);

  return (
    <View
      style={[
        styles.container,
        // { backgroundColor: colors(theme).secondaryLight, borderRadius: 8 },
      ]}
    >
      <View
        style={{
          position: "absolute",
          // backgroundColor: colors(theme).secondary,
          height: "100%",
          alignSelf: "flex-start",
          width: barWidth,
          borderRadius: 8,
        }}
      />
      <View style={{ flex: 1 }}>
        <AppText
          style={{
            fontWeight: "bold",
            fontSize: 28,
            color: colors(theme).onSurface,
          }}
        >
          {currentHourHeader}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 10,
    marginHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
  },
});
