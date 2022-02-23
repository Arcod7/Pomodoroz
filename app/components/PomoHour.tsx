import React, { useEffect, useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import colors from "../config/colors";
import {
  currentCompareHour,
  currentHour,
  getWidthFromHours,
  isItTheCurrentPomo,
  now,
  renderLeftHour,
  renderRightHour,
  today,
} from "../config/date";
import AppText from "./AppText";

function PomoHour({
  hour,
  onPress,
  backgroundColor,
  // active = false
}) {
  const [barWidth, setBarWidth] = useState("100%");
  const [barColor, setBarColor] = useState(colors.primary);

  const active = isItTheCurrentPomo(hour);

  // const barWidth = "100%";
  // const barColor = colors.primary;

  useEffect(() => {
    // console.log(active);
    if (active) {
      const interval = setInterval(() => {
        // console.log("\nThis will run every 5 seconds!");

        const { newBarWidth, newBarColor } = getWidthFromHours(
          renderLeftHour(hour)
        );
        // console.log(newBarWidth);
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
  // useEffect(() => {
  //   console.log("update time", currentHour());
  //   if (active) {
  //     const { newBarWidth, newBarColor } = getWidthFromHours(
  //       renderLeftHour(hour)
  //     );
  //     console.log(newBarWidth);
  //     setBarWidth(newBarWidth);
  //     setBarColor(newBarColor);
  //   }
  // }, [currentHour()]);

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
            width: "60%", // "75%"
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
            >
              {/* {currentHour} */}
            </View>
          )}
        </View>
        <AppText style={styles.text}>{renderRightHour(hour)}</AppText>
      </View>
      {/* <AppText style={styles.text}>
        {hour.length == 4 || hour.length == 5 ? hour : hour + "00"}
      </AppText>
      <AppText style={[styles.text, { alignSelf: "center" }]}>{"-"}</AppText>
      <AppText style={styles.text}>
        {hour.length == 2
          ? hour.slice(0, 2) + 25
          : hour.length == 3
          ? hour.slice(0, 3) + 25
          : hour.length == 4
          ? hour.slice(0, 2) + 55
          : hour.slice(0, 3) + 55}
      </AppText> */}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    // marginRight: 15,
    marginBottom: 10,
    // backgroundColor: colors.darkGrey + "50",
    // padding: 7,
    // borderRadius: 10,
  },
  text: {
    color: colors.secondary,
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default PomoHour;
