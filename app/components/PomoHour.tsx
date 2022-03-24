import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import colors from "../config/colors";
import {
  currentHour,
  isItTheCurrentPomo,
  renderLeftHour,
  renderRightHour,
} from "../config/date";
import AppText from "./AppText";

const getWidthFromHours = (pomoHour: string) => {
  let minutes = parseInt(currentHour().slice(-2));
  if (parseInt(pomoHour.slice(-2)) != 0) {
    minutes -= 30;
  }
  const width = (minutes / 25) * 100;
  // console.log(width);
  const newBar = {
    width: width == 0 ? "1%" : width > 100 ? "100%" : width + "%",
    color: width > 100 || width < 0 ? colors.green : colors.primary,
  };
  return newBar;
};

export default function PomoHour({ hour = "" }) {
  const [bar, setBar] = useState({ width: "100%", color: colors.primary });
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (active) {
      const interval = setInterval(() => {
        var previousTime = "";
        if (previousTime != currentHour()) {
          setBar(getWidthFromHours(renderLeftHour(hour)));
        }
        previousTime = currentHour();
      }, 1000);
      return () => {
        clearInterval(interval);
      };
    }
  }, [active]);

  useEffect(() => {
    if (isItTheCurrentPomo(hour)) {
      setActive(true);
      setBar(getWidthFromHours(renderLeftHour(hour)));
    } else {
      setActive(false);
    }

    //? we can animate when the currentItemViwed changes !
  }, [hour]);

  return (
    <View style={styles.container}>
      <AppText style={styles.text}>{renderLeftHour(hour)}</AppText>
      <View
        style={{
          backgroundColor: colors.secondarySoft,
          height: 10,
          width: active ? "100%" : 10,
          borderRadius: 3,
          marginHorizontal: 15,
        }}
      >
        {active && (
          <View
            style={{
              backgroundColor: bar.color,
              height: "100%",
              width: bar.width,
              borderRadius: 3,
            }}
          />
        )}
      </View>
      <AppText style={styles.text}>{renderRightHour(hour)}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
    paddingHorizontal: 85,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: colors.secondary,
    fontWeight: "bold",
    fontSize: 16,
  },
});
