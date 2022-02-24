import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import colors from "../config/colors";
import { shadow } from "../config/utils";
import AppButton from "./AppButton";
import AppText from "./AppText";
import Icon from "./Icon";
import pSBC from "shade-blend-color";

function PomoIcon({ name, size }) {
  return <Icon name={name} size={size} color={colors.darkGrey} />;
}

function PomodoroDrawer({
  item,
  onPress,
  width = 104,
  active = false,
  viewed = false,
}) {
  return (
    <TouchableOpacity
      style={[
        {
          width,
          aspectRatio: 1 / 1,
          borderRadius: 25,
          justifyContent: "center",
          alignItems: "center",
          padding: 1,
          backgroundColor: colors.lightGrey,
          marginRight: 15,
          marginLeft: 5,
        },
        // styles.shadow,
        active
          ? {
              borderWidth: 3,
              borderColor: colors.primary, //? item.pomoType.icon.backgroundColor + "C5",
            }
          : {},
        {
          backgroundColor: item.pomoType.icon.backgroundColor + "80",
        },
        //  pSBC(0.8, item.pomoType.icon.backgroundColor)
      ]}
      onPress={() => onPress()}
    >
      {viewed && (
        <View
          style={{
            width: "90%",
            height: "90%",
            borderRadius: 24,
            backgroundColor: colors.secondarySoft + "80",
            position: "absolute",
          }}
        />
      )}
      <PomoIcon name={item.pomoType.icon.name} size={60} />
      <View style={{ width: "80%", alignItems: "center" }}>
        <AppText style={[styles.homeTitle, styles.text]}>
          {item.pomoType.name}
        </AppText>
      </View>
    </TouchableOpacity>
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
        shadow,
      ]}
    >
      <PomoIcon name={iconName} size={50} />
    </View>
  );
}

function PomodoroModal({
  item,
  onPress = () => null,
  deleteMode = false,
  handleDelete = () => console.log("handle delete"),
  onLongPress = () => null,
  shouldBeDeleted = false,
}) {
  return (
    <View style={styles.modalContainer}>
      <TouchableOpacity
        style={[
          styles.modalTouchableContainer,
          shadow,
          {
            backgroundColor: shouldBeDeleted
              ? pSBC(0.9, pSBC(-0.2, item.icon.backgroundColor))
              : item.icon.backgroundColor,
          },
        ]}
        onPress={!deleteMode ? onPress : () => null}
        onLongPress={onLongPress}
        activeOpacity={deleteMode ? 1 : 0.4}
      >
        <PomoIcon name={item.icon.name} size={90} />
        <View style={{ justifyContent: "center", flex: 1 }}>
          <AppText style={styles.modalName} numberOfLines={2}>
            {item.name}
          </AppText>
        </View>
      </TouchableOpacity>
      {deleteMode && !shouldBeDeleted && item.id != 0 && (
        <AppButton
          onPress={handleDelete}
          style={styles.deleteButton}
          iconName="close"
          iconColor={colors.white}
          iconBackgroundColor={colors.grey}
          iconStyle={shadow}
          iconSize={32}
          roundFeedback
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  deleteButton: {
    position: "absolute",
    zIndex: 100,
    top: -7,
    left: -7,
    elevation: 10,
  },
  text: {
    color: colors.lightGrey,
  },
  homeTitle: {
    fontSize: 14,
  },
  modalContainer: {
    width: "30%",
    margin: 4,
  },
  modalTouchableContainer: {
    flex: 1,
    padding: 10,
    paddingVertical: 18,
    alignItems: "center",
    borderRadius: 15,
    zIndex: 1,
  },
  modalName: {
    marginTop: 5,
    color: colors.lightGrey,
    textAlign: "center",
    fontSize: 15,
  },
});

export { PomoIcon, PomodoroDrawer, PomodoroEdit, PomodoroModal };
