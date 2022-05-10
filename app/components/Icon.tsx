import React from "react";
import { View } from "react-native";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import colors from "../config/colors";

export default function Icon({
  name = "cloud-question",
  size = 50,
  backgroundColor = colors().transp,
  borderWidth = 0,
  color = colors().white,
  borderColor = colors().white,
  style = {},
  community = true,
}) {
  return (
    <View
      style={[
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor,
          borderWidth,
          borderColor,
          justifyContent: "center",
          alignItems: "center",
        },
        style,
      ]}
    >
      {community ? (
        <MaterialCommunityIcons name={name} color={color} size={size * 0.6} />
      ) : (
        <MaterialIcons name={name} color={color} size={size * 0.6} />
      )}
    </View>
  );
}
