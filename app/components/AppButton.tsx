import React from "react";
import { TouchableNativeFeedback, View } from "react-native";
import colors from "../config/colors";
import Icon from "./Icon";

export default function AppButton({
  children = [],
  onPress = Function,
  style = {},
  iconName = "alert-box",
  iconColor = colors.black,
  iconSize = 60,
  roundFeedback = false,
  iconBackgroundColor = "#00000000",
  iconCommunity = true,
}) {
  return (
    <TouchableNativeFeedback
      onPress={onPress}
      background={TouchableNativeFeedback.Ripple("", roundFeedback)}
    >
      <View
        style={[
          {
            width: iconSize,
            height: children ? "auto" : iconSize,
            justifyContent: "center",
            alignItems: "center",
          },
          style,
        ]}
      >
        <Icon
          name={iconName}
          color={iconColor}
          size={iconSize}
          backgroundColor={iconBackgroundColor}
          community={iconCommunity}
        />
        {children}
      </View>
    </TouchableNativeFeedback>
  );
}
