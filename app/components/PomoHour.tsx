import React, { useContext, useEffect, useState } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { ProgressBar } from "react-native-paper";
import { ThemeContext } from "../../context-store/context";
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
  const width = minutes / 25;
  // console.log(width);
  return width > 1 ? 1 : width;
};

export default function PomoHour({ hour = "" }) {
  const { theme } = useContext(ThemeContext);

  const [barWidth, setBarWidth] = useState(100);
  const [active, setActive] = useState(false);

  // Animation
  const [index, setIndex] = useState(0);
  const [current, setCurrent] = useState(new Animated.Value(0));
  const [progress, setProgress] = useState(new Animated.Value(0));

  const progressAnim = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ["5%", "100%"],
  });

  useEffect(() => {
    if (active) {
      var previousTime = "";
      const interval = setInterval(() => {
        if (previousTime != currentHour()) {
          setBarWidth(getWidthFromHours(renderLeftHour(hour)));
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
      // setBarWidth(getWidthFromHours(renderLeftHour(hour)));
    } else {
      setActive(false);
    }

    //? we can animate when the currentItemViwed changes !
  }, [hour]);

  useEffect(() => {
    let goTo = active ? 1 : 0;
    Animated.parallel([
      Animated.timing(current, {
        toValue: 1,
        duration: 400,
        useNativeDriver: false,
      }),
      Animated.timing(progress, {
        toValue: goTo,
        duration: 400,
        useNativeDriver: false,
      }),
    ]).start(() => {
      setIndex(goTo);
      current.setValue(0);
    });
  }, [active]);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors(theme).background,
        },
      ]}
    >
      <AppText style={[styles.text, { color: colors(theme).grey }]}>
        {renderLeftHour(hour)}
      </AppText>
      <Animated.View style={{ width: progressAnim, marginHorizontal: 15 }}>
        <ProgressBar
          progress={active ? barWidth : 0}
          color={
            barWidth >= 1 || barWidth < 0
              ? colors(theme).secondary
              : colors(theme).primary
          }
        />
      </Animated.View>
      {/* <View
        style={{
          backgroundColor: colors(theme).secondaryLight,
          height: 10,
          width: active ? "100%" : 10,
          borderRadius: 3,
          marginHorizontal: 15,
        }}
      >
        {active && (
          <View
            style={{
              backgroundColor:
                barWidth > 100 || barWidth < 0
                  ? colors(theme).secondary
                  : colors(theme).primary,
              height: "100%",
              width: barWidth.toString() + "%",
              borderRadius: 3,
            }}
          />
        )}
      </View> */}
      <AppText style={[styles.text, { color: colors(theme).grey }]}>
        {renderRightHour(hour)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 10,
    paddingHorizontal: 85,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontWeight: "bold",
    fontSize: 16,
  },
});
