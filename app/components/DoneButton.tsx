import React from "react";
import { TouchableNativeFeedback, TouchableOpacity, View } from "react-native";
import colors from "../config/colors";
import AppText from "./AppText";

export default function DoneButton({
  title = "",
  onPress = () => console.log("new button pressed"),
  color = colors().primary,
}) {
  return (
    <View
      style={[
        {
          borderRadius: 5,
          position: "absolute",
          right: 15,
          overflow: "hidden",
        },
      ]}
    >
      <TouchableNativeFeedback onPress={onPress}>
        <View
          style={[
            {
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: color,
              padding: 7,
              borderRadius: 5,
            },
          ]}
        >
          <AppText style={{ color: colors().white }} adjustsFontSizeToFit>
            {title}
          </AppText>
        </View>
      </TouchableNativeFeedback>
    </View>
  );
}
