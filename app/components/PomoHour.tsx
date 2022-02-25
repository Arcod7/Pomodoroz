import React, { useEffect, useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import colors from "../config/colors";
import {
  getWidthFromHours,
  isItTheCurrentPomo,
  renderLeftHour,
  renderRightHour,
} from "../config/date";
import AppText from "./AppText";

export default function PomoHour({ hour = "", onPress = () => null }) {
  const [barWidth, setBarWidth] = useState("100%");
  const [barColor, setBarColor] = useState(colors.primary);

  const active = isItTheCurrentPomo(hour);

  useEffect(() => {
    if (active) {
      const interval = setInterval(() => {
        const { newBarWidth, newBarColor } = getWidthFromHours(
          renderLeftHour(hour)
        );
        setBarWidth(newBarWidth);
        setBarColor(newBarColor);
      }, 5000);
      return () => {
        clearInterval(interval);
      };
    }
  }, [active]);
  useEffect(() => {
    if (active) {
      setBarWidth(getWidthFromHours(renderLeftHour(hour)).newBarWidth);
    }
  }, [active]);

  useEffect(() => {
    // console.log(hour);
    //? we can animate when the currentItemViwed changes !
  }, [hour]);

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <AppText style={styles.text}>{renderLeftHour(hour)}</AppText>
        <View
          style={{
            backgroundColor: colors.secondarySoft,
            height: 10,
            width: "60%",
            borderRadius: 3,
          }}
        >
          {active && (
            <View
              style={{
                backgroundColor: barColor,
                height: "100%",
                width: barWidth,
                borderRadius: 3,
              }}
            />
          )}
        </View>
        <AppText style={styles.text}>{renderRightHour(hour)}</AppText>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  text: {
    color: colors.secondary,
    fontWeight: "bold",
    fontSize: 16,
  },
});
