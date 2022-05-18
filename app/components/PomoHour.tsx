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

export default function PomoHour({
  hour = "",
  barWidth = 0.5,
  inPause = false,
}) {
  const { theme } = useContext(ThemeContext);

  const [active, setActive] = useState(false);

  // Animation
  const [index, setIndex] = useState(0);
  const [current, setCurrent] = useState(new Animated.Value(0));
  const [progress, setProgress] = useState(new Animated.Value(0));

  const progressAnim = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ["4%", "100%"],
  });

  useEffect(() => {
    if (isItTheCurrentPomo(hour)) {
      setActive(true);
    } else {
      setActive(false);
    }

    //? we can animate when the currentItemViwed changes !
  }, [hour, inPause]);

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
        duration: !!goTo ? 200 : 500,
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
          color={inPause ? colors(theme).secondary : colors(theme).primary}
          style={{ height: 6, borderRadius: 2.5 }}
        />
      </Animated.View>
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
