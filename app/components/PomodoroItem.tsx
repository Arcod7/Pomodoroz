import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import colors from "../config/colors";
import AppText from "./AppText";
import Icon from "./Icon";

const transpCircle = colors.whiteTransp;

function PomoIcon({ name, size }) {
  return (
    <Icon
      name={name}
      size={size}
      color={colors.darkGrey}
      borderColor={colors.black}
      borderWidth={size / 30}
      backgroundColor={transpCircle}
    />
  );
}

function PomodoroHome({ item, onPress }) {
  return (
    <TouchableOpacity
      style={[
        styles.item,
        styles.shadow,
        { backgroundColor: item.icon.backgroundColor },
      ]}
      onPress={onPress}
    >
      <AppText style={[styles.homeTextedHour, styles.text]}>
        {item.hour}
      </AppText>
      <PomoIcon name={item.icon.name} size={60} />
      <View style={{ width: "60%", alignItems: "center" }}>
        <AppText style={[styles.homeTitle, styles.text]}>{item.name}</AppText>
      </View>
    </TouchableOpacity>
  );
}

function PomodoroHomeDetails({ item }) {
  return (
    <View style={styles.homeDetailsContainer}>
      {/* header */}
      <View
        style={{
          padding: 10,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          // borderWidth: 2,
        }}
      >
        <PomoIcon name={item.icon.name} size={60} />
        <View
          style={
            {
              // backgroundColor: "tomato"
            }
          }
        >
          <AppText style={{ fontSize: 25 }}>{item.name}</AppText>
        </View>
        <View style={{ marginRight: 10 }}>
          <AppText>{item.hour}</AppText>
          <AppText style={{ alignSelf: "center" }}>{"-"}</AppText>
          <AppText>{item.hour.slice(0, 2) + 25}</AppText>
        </View>
      </View>

      {/* tasks */}
      <View
        style={{
          flex: 1,
          flexDirection: "row",
          backgroundColor: "#00FF00" + "20",
        }}
      ></View>
    </View>
  );
}

function PomodoroEdit({ iconName, backgroundColor }) {
  return (
    <View
      style={[
        {
          marginRight: 12,
          padding: 5,
          backgroundColor,
          borderRadius: 10,
        },
        styles.shadow,
      ]}
    >
      <PomoIcon name={iconName} size={50} />
    </View>
  );
}

function PomodoroModal({ item, onPress }) {
  return (
    <TouchableOpacity
      style={[
        styles.modalContainer,
        styles.shadow,
        { backgroundColor: item.icon.backgroundColor },
      ]}
      onPress={onPress}
    >
      <PomoIcon name={item.icon.name} size={90} />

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
    justifyContent: "space-around",
    alignItems: "center",
    padding: 1,
    backgroundColor: colors.lightGrey,
  },
  text: {
    color: colors.lightGrey,
  },
  homeTextedHour: { fontWeight: "bold" },
  homeTitle: {
    fontSize: 14,
  },
  homeDetailsContainer: {
    flex: 1,
    // margin: 5,
    // padding: 10,
    // borderRadius: 20,
    // borderColor: colors.black,
    // borderWidth: 5,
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
  shadow: {
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.32,
    shadowRadius: 5.46,

    elevation: 9,
  },
});

export { PomodoroHome, PomodoroHomeDetails, PomodoroEdit, PomodoroModal };
// PomodoroEdit, PomodoroModal
