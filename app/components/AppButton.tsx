import React from "react";
import { TouchableNativeFeedback, View } from "react-native";

export default function AppButton({ onPress, children, style = {} }) {
  return (
    <TouchableNativeFeedback onPress={onPress}>
      <View style={style}>{children}</View>
    </TouchableNativeFeedback>
  );
}
