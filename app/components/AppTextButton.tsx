import React from "react";
import { TouchableOpacity, View } from "react-native";
import colors from "../config/colors";
import AppText from "./AppText";
import Icon from "./Icon";

export default function AppTextButton({
  children,
  onPress = () => console.log("new button pressed"),
  color = colors.secondary,
  style = {},
  textStyle = {},
  iconName = "",
}) {
  return (
    <TouchableOpacity
      style={[
        {
          height: 50,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: color,
          borderRadius: 25,
          flexDirection: "row",
          paddingLeft: 8,
          paddingRight: 20,

          // Shadow
          shadowColor: "#000",
          shadowOffset: {
            width: 0,
            height: 1,
          },
          shadowOpacity: 0.22,
          shadowRadius: 2.22,

          elevation: 3,
        },
        style,
      ]}
      onPress={onPress}
    >
      {!!iconName && <Icon name={iconName} size={35} />}
      <AppText style={textStyle} adjustsFontSizeToFit>
        {children}
      </AppText>
    </TouchableOpacity>
  );
}
