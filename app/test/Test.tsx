import React, { useState, useContext } from "react";
import { Animated, Dimensions, View } from "react-native";
import { FAB } from "react-native-paper";
import colors from "../config/colors";
import { ThemeContext } from "../../context-store/context";
export default function Test() {
  const [index, setIndex] = useState(0);
  const [current, setCurrent] = useState(new Animated.Value(0));
  const [progress, setProgress] = useState(new Animated.Value(0));

  const handleLeftPress = () => {
    Animated.parallel([
      Animated.timing(current, {
        toValue: 1,
        duration: 400,
        useNativeDriver: false,
      }),
      Animated.timing(progress, {
        toValue: index + 1,
        duration: 400,
        useNativeDriver: false,
      }),
    ]).start(() => {
      setIndex(index + 1);
      current.setValue(0);
    });
  };

  const handleRightPress = () => {
    Animated.parallel([
      Animated.timing(current, {
        toValue: 1,
        duration: 400,
        useNativeDriver: false,
      }),
      Animated.timing(progress, {
        toValue: index - 1,
        duration: 100,
        useNativeDriver: false,
      }),
    ]).start(() => {
      setIndex(index - 1);
      current.setValue(0);
    });
  };
  const progressAnim = progress.interpolate({
    inputRange: [0, 2],
    outputRange: ["20%", "100%"],
  });
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Animated.View
        style={[
          {
            backgroundColor: "#fc5c56",
            height: 100,
            borderRadius: 50,
            position: "absolute",
            top: 100,
            width: progressAnim,
          },
        ]}
      ></Animated.View>
      <FAB
        icon={"plus"}
        style={{
          position: "absolute",
          margin: 16,
          left: 0,
          bottom: 0,
        }}
        onPress={handleLeftPress}
        label="export"
      />
      <FAB
        icon={"plus"}
        style={{
          position: "absolute",
          margin: 16,
          right: 0,
          bottom: 0,
        }}
        onPress={handleRightPress}
        label="export"
      />
    </View>
  );
}
