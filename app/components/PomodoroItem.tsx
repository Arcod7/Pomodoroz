import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import colors from "../config/colors";
import { shadow } from "../config/utils";
import AppButton from "./AppButton";
import AppText from "./AppText";
import Icon from "./Icon";
import pSBC from "shade-blend-color";

function PomoIcon({ name, size, color = colors.darkGrey }) {
  return <Icon name={name} size={size} color={color} />;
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
              borderColor: colors.primary, //? item.pomoType.backgroundColor + "C5",
            }
          : {
              // borderWidth: viewed ? 3 : 0,
              // borderColor: item.pomoType.backgroundColor,
            },
        {
          backgroundColor: pSBC(0.4, item.pomoType.backgroundColor),
          // backgroundColor: viewed
          //   ? pSBC(0.2, item.pomoType.backgroundColor)
          //   : pSBC(0.4, item.pomoType.backgroundColor),
        },
      ]}
      onPress={() => onPress()}
    >
      {viewed && (
        <Icon
          name="eye"
          color={colors.grey}
          style={{ position: "absolute", left: 4, top: 0 }}
          size={35}
        />
      )}
      <PomoIcon name={item.pomoType.iconName} size={60} />
      <View style={{ width: "80%", alignItems: "center" }}>
        <AppText style={[styles.homeTitle, styles.text]}>
          {item.pomoType.title}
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
  onPress = () => console.log("handle onPress"),
  deleteMode = false,
  handleDelete = () => console.log("handle delete"),
  handleCancelDelete = () => console.log("handle CancelDelete"),
  handleEdit = () => console.log("edit this"),
  onLongPress = () => console.log("handle onLongPress"),
  shouldBeDeleted = false,
  width = 100,
}) {
  return (
    <TouchableOpacity
      style={[
        styles.modalTouchableContainer,
        shadow,
        {
          backgroundColor: shouldBeDeleted
            ? pSBC(0.9, pSBC(-0.2, item.backgroundColor))
            : item.backgroundColor,
          width,
        },
      ]}
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={deleteMode ? 1 : 0.4}
      disabled={deleteMode}
    >
      <PomoIcon name={item.iconName} size={90} />
      <View
        style={{ justifyContent: "center", height: 40, marginHorizontal: 10 }}
      >
        <AppText style={styles.modalName} numberOfLines={2}>
          {item.title}
        </AppText>
      </View>
      {deleteMode &&
        item.id != 0 &&
        (!shouldBeDeleted ? (
          <>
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
            <TouchableOpacity onPress={handleEdit} style={styles.editButton}>
              <Icon name="pencil" color={colors.darkGrey} size={30} />
            </TouchableOpacity>
          </>
        ) : (
          <AppButton
            onPress={handleCancelDelete}
            style={styles.deleteButton}
            iconName="keyboard-backspace"
            iconColor={colors.white}
            iconBackgroundColor={colors.grey}
            iconStyle={shadow}
            iconSize={32}
            roundFeedback
          />
        ))}
    </TouchableOpacity>
  );
}

function PomodoroImport({
  item,
  onPress = () => console.log("handle onPress"),
  selected = false,
}) {
  return (
    <TouchableOpacity
      style={[
        styles.modalTouchableContainer,
        shadow,
        {
          backgroundColor: selected
            ? item.backgroundColor
            : pSBC(0.9, pSBC(-0.2, item.backgroundColor)),
          width: "25%",
          flex: 0,
          marginBottom: 20,
        },
      ]}
      onPress={onPress}
    >
      <PomoIcon
        name={item.iconName}
        size={60}
        color={selected ? colors.darkGrey : colors.grey}
      />
      <View
        style={{ justifyContent: "center", height: 40, marginHorizontal: 10 }}
      >
        <AppText
          style={[
            styles.modalName,
            { color: selected ? colors.lightGrey : colors.grey },
          ]}
          numberOfLines={2}
        >
          {item.title}
        </AppText>
      </View>
      {/* <AppButton
        onPress={onPress}
        style={[styles.editButton, { left: -2, top: -2 }]}
        iconName={
          selected ? "checkbox-blank-circle" : "checkbox-blank-circle-outline"
        }
        iconSize={30}
        roundFeedback
      /> */}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  editButton: {
    position: "absolute",
    zIndex: 100,
    alignSelf: "center",
    top: 5,
    left: 5,
    elevation: 10,
  },
  deleteButton: {
    position: "absolute",
    zIndex: 100,
    top: -7,
    right: -7,
    elevation: 10,
  },
  text: {
    color: colors.lightGrey,
  },
  homeTitle: {
    fontSize: 14,
  },
  modalTouchableContainer: {
    flex: 1,
    // padding: 10,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 15,
    zIndex: 1,
  },
  modalName: {
    color: colors.lightGrey,
    textAlign: "center",
    fontSize: 15,
  },
});

export {
  PomoIcon,
  PomodoroDrawer,
  PomodoroEdit,
  PomodoroModal,
  PomodoroImport,
};
