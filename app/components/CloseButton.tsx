import React from "react";
import colors from "../config/colors";
import AppButton from "./AppButton";

export default function CloseButton({ onPress }) {
  return (
    <AppButton
      iconName={"close"}
      iconSize={65}
      iconColor={colors.primary}
      roundFeedback
      onPress={onPress}
    />
  );
}
