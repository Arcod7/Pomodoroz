import React from "react";
import { TouchableNativeFeedback, TouchableOpacity, View } from "react-native";
import colors from "../config/colors";
import { shadow } from "../config/utils";
import Icon from "./Icon";

export default function AppButton({
  children = [],
  onPress = () => console.log("new button pressed"),
  style = {},
  iconName = "alert-box",
  iconColor = colors().black,
  iconSize = 50,
  nativeFeedback = false,
  roundFeedback = true,
  iconBackgroundColor = "#00000000",
  iconCommunity = true,
  iconStyle = {},
  haveShadow = false,
  activeOpacity = 0.2,
  disabled = false,
}) {
  return (
    <>
      {nativeFeedback ? (
        <TouchableNativeFeedback
          onPress={onPress}
          background={TouchableNativeFeedback.Ripple(iconColor, roundFeedback)}
          disabled={disabled}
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
              haveShadow ? shadow : {},
            ]}
          >
            <Icon
              name={iconName}
              color={iconColor}
              size={iconSize}
              backgroundColor={iconBackgroundColor}
              community={iconCommunity}
              style={iconStyle}
            />
            {children}
          </View>
        </TouchableNativeFeedback>
      ) : (
        <TouchableOpacity
          activeOpacity={activeOpacity}
          onPress={onPress}
          style={[
            {
              width: iconSize,
              height: children ? "auto" : iconSize,
              justifyContent: "center",
              alignItems: "center",
            },
            style,
            haveShadow ? shadow : {},
          ]}
          disabled={disabled}
        >
          <Icon
            name={iconName}
            color={iconColor}
            size={iconSize}
            backgroundColor={iconBackgroundColor}
            community={iconCommunity}
            style={iconStyle}
          />
          {children}
        </TouchableOpacity>
      )}
    </>
  );
}
