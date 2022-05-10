import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import colors from "../config/colors";
import Icon from "./Icon";

function PomoButton({ show, onPress, children, left = false }) {
  return (
    <View style={styles.navigatePomosButton}>
      {show && (
        <TouchableOpacity
          style={[
            styles.navigatePomosButtonTouchable,
            { justifyContent: left ? "flex-end" : "flex-start" },
          ]}
          onPress={onPress}
        >
          {children}
        </TouchableOpacity>
      )}
    </View>
  );
}

function LeftPomoButton({
  onPress,
  show,
  iconName,
  color,
}: {
  onPress: () => void;
  show: boolean;
  iconName: string;
  color: string;
}) {
  return (
    <PomoButton onPress={onPress} show={show} left>
      <Icon
        name="chevron-left"
        color={color}
        size={35}
        style={{ left: 0, position: "absolute" }}
      />
      <Icon name={iconName} color={color} />
    </PomoButton>
  );
}

function RightPomoButton({
  onPress,
  show,
  iconName,
  color,
}: {
  onPress: () => void;
  show: boolean;
  iconName: string;
  color: string;
}) {
  return (
    <PomoButton onPress={onPress} show={show}>
      <Icon name={iconName} color={color} />
      <Icon
        name="chevron-right"
        color={color}
        size={35}
        style={{ right: 0, position: "absolute" }}
      />
    </PomoButton>
  );
}

const styles = StyleSheet.create({
  navigatePomosButton: {
    width: 70,
    height: "100%",
    opacity: 0.8,
  },
  navigatePomosButtonTouchable: {
    flex: 1,
    // backgroundColor: colors().secondary,
    flexDirection: "row",
    alignItems: "center",
  },
});

export { LeftPomoButton, RightPomoButton };
