import React from "react";
import {
  StyleSheet,
  TouchableNativeFeedback,
  TouchableOpacity,
  View,
} from "react-native";
import colors from "../config/colors";
import AppButton from "./AppButton";
import AppText from "./AppText";
import Icon from "./Icon";

export default function PickerItem({ item, onPress }) {
  return (
    <AppButton onPress={onPress} style={styles.container}>
      <Icon
        name={item.iconName}
        backgroundColor={item.backgroundColor}
        color={colors.darkGrey}
        size={90}
      />

      <AppText style={styles.label}>{item.label}</AppText>
    </AppButton>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    alignItems: "center",
    width: "33%",
  },
  label: { marginTop: 5, color: colors.lightGrey, textAlign: "center" },
});
