import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import colors from "../config/colors";
import AppText from "./AppText";
import Icon from "./Icon";

function PomodoroHome({ item, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.item, { backgroundColor: item.icon.backgroundColor }]}
      onPress={onPress}
    >
      <AppText style={[styles.textedHour, styles.text]}>{item.hour}</AppText>
      <Icon
        name={item.icon.name}
        size={60}
        color={colors.darkGrey}
        backgroundColor="#AAAAAA60"
      />
      <View style={{ width: "60%", alignItems: "center" }}>
        <AppText style={[styles.title, styles.text]}>{item.name}</AppText>
      </View>
    </TouchableOpacity>
  );
}

function PomodoroEdit({ iconName, backgroundColor }) {
  return (
    <View
      style={{
        marginRight: 12,
        padding: 5,
        backgroundColor,
        borderRadius: 10,
      }}
    >
      <Icon
        name={iconName}
        size={50}
        color={colors.darkGrey}
        backgroundColor={"#AAAAAA60"}
      />
    </View>
  );
}

function PomodoroModal({ item, onPress }) {
  return (
    <TouchableOpacity
      style={[
        styles.modalContainer,
        { backgroundColor: item.icon.backgroundColor },
      ]}
      onPress={onPress}
    >
      <Icon
        name={item.icon.name}
        backgroundColor={"#AAAAAA60"}
        color={colors.darkGrey}
        size={90}
      />
      <AppText style={styles.modalName}>{item.name}</AppText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    // flex: 1,
    height: 104,
    width: 104,
    borderRadius: 35,
    justifyContent: "space-between",
    alignItems: "center",
    padding: 1,
    backgroundColor: colors.lightGrey,
  },
  text: {
    color: colors.lightGrey,
  },
  textedHour: { fontWeight: "bold" },
  title: {
    fontSize: 13,
  },
  modalContainer: {
    padding: 10,
    borderRadius: 15,
    paddingVertical: 30,
    alignItems: "center",
    width: "31%",
    marginVertical: 4,
  },
  modalName: { marginTop: 5, color: colors.lightGrey, textAlign: "center" },
});

export { PomodoroHome, PomodoroEdit, PomodoroModal };
// PomodoroEdit, PomodoroModal
