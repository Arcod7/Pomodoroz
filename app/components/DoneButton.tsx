import React, { useContext } from "react";
import { TouchableNativeFeedback, View } from "react-native";
import { ThemeContext } from "../../context-store/context";
import colors from "../config/colors";
import AppText from "./AppText";

export default function DoneButton({
  title = "",
  onPress = () => console.log("new button pressed"),
  color = colors().primary,
  textColor = colors().onPrimary,
  disabled = false,
}: {
  title: string;
  onPress: () => void;
  color: string;
  textColor: string;
  disabled: boolean;
}) {
  const { theme } = useContext(ThemeContext);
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
      <TouchableNativeFeedback onPress={onPress} disabled={disabled}>
        <View
          style={[
            {
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: disabled
                ? colors(theme).onSurfaceDisabled
                : color,
              padding: 7,
              borderRadius: 5,
            },
          ]}
        >
          <AppText style={{ color: textColor }} adjustsFontSizeToFit>
            {title}
          </AppText>
        </View>
      </TouchableNativeFeedback>
    </View>
  );
}
