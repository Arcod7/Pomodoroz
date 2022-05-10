import React, { useContext, useEffect, useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import colors from "../config/colors";
import { shadow } from "../config/utils";
import AppText from "./AppText";
import Icon from "./Icon";
import pSBC from "shade-blend-color";
import { FAB } from "react-native-paper";
import { ThemeContext } from "../../context-store/context";

function PomoIcon({ name, size, color = colors().darkGrey }) {
  return <Icon name={name} size={size} color={color} />;
}

function PomodoroDrawer({
  item,
  onPress,
  width = 104,
  active = false,
  viewed = false,
}: {
  item: object;
  onPress: () => void;
  width: number;
  active: boolean;
  viewed: boolean;
}) {
  const { theme } = useContext(ThemeContext);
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
          marginRight: 15,
          marginLeft: 5,
          backgroundColor: pSBC(
            theme == "light" ? 0.4 : -0.15,
            item.pomoType.backgroundColor
          ),
          elevation: 1,
        },
        active
          ? {
              borderWidth: theme == "light" ? 3 : 4,
              borderColor: colors(theme).primary, //? item.pomoType.backgroundColor + "C5",
            }
          : {
              // borderWidth: viewed ? 3 : 0,
              // borderColor: item.pomoType.backgroundColor,
            },
      ]}
      onPress={() => onPress()}
    >
      {viewed && (
        <Icon
          name="eye"
          color={colors(theme).onColor}
          style={{ position: "absolute", left: 4, top: 0 }}
          size={35}
        />
      )}
      <PomoIcon name={item.pomoType.iconName} size={60} />
      <View style={{ width: "80%", alignItems: "center" }}>
        <AppText style={[styles.homeTitle, { color: colors(theme).onColor }]}>
          {item.pomoType.title}
        </AppText>
      </View>
    </TouchableOpacity>
  );
}

function PomodoroHome({
  iconName,
  iconColor,
  backgroundColor,
}: {
  iconName: string;
  iconColor: string;
  backgroundColor: string;
}) {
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
      <PomoIcon name={iconName} size={50} color={iconColor} />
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
  childrenWidth = 100,
  itemWidth = 80,
}) {
  const { theme } = useContext(ThemeContext);
  const [elevation, setElevation] = useState(6);
  return (
    <View
      style={{
        width: childrenWidth,
        alignItems: "center",
        justifyContent: "center",
        opacity: 1,
      }}
    >
      <TouchableOpacity
        style={[
          styles.modalTouchableContainer,
          {
            backgroundColor: shouldBeDeleted
              ? pSBC(0.9, pSBC(-0.2, item.backgroundColor))
              : item.backgroundColor,
            width: itemWidth,
            elevation: 1,
          },
        ]}
        onPress={onPress}
        onLongPress={onLongPress}
        activeOpacity={deleteMode ? 1 : 0.4}
        disabled={deleteMode}
      >
        <PomoIcon
          name={item.iconName}
          size={90}
          color={shouldBeDeleted ? colors(theme).grey : colors(theme).onColor}
        />
        <View
          style={{
            justifyContent: "center",
            height: 40,
            marginHorizontal: 10,
          }}
        >
          <AppText
            style={[styles.modalName, { color: colors(theme).onColor }]}
            numberOfLines={2}
          >
            {item.title}
          </AppText>
        </View>
        {deleteMode && item.id != 0 && (
          <>
            {/* <AppButton
                onPress={!shouldBeDeleted ? handleDelete : handleCancelDelete}
                style={styles.deleteButton}
                iconName={!shouldBeDeleted ? "close" : "keyboard-backspace"}
                iconColor={colors().white}
                iconBackgroundColor={colors().grey}
                iconStyle={shadow}
                iconSize={32}
                nativeFeedback
              /> */}
            <FAB
              onPress={() => {
                setElevation(12),
                  setTimeout(() => {
                    setElevation(6);
                  }, 1000);
                if (!shouldBeDeleted) {
                  handleDelete();
                } else {
                  handleCancelDelete();
                }
              }}
              style={[
                styles.deleteButton,
                {
                  elevation,
                  backgroundColor: shouldBeDeleted
                    ? colors(theme).grey
                    : colors(theme).error,
                },
              ]}
              icon={!shouldBeDeleted ? "close" : "keyboard-backspace"}
              small
              color={colors(theme).onError}
            />
            {!shouldBeDeleted && (
              <TouchableOpacity onPress={handleEdit} style={styles.editButton}>
                <Icon name="pencil" color={colors(theme).darkGrey} size={30} />
              </TouchableOpacity>
            )}
          </>
        )}
      </TouchableOpacity>
    </View>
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
        // shadow,
        {
          elevation: 1,
          backgroundColor: selected
            ? item.backgroundColor
            : pSBC(0.9, pSBC(-0.2, item.backgroundColor)),
          width: "27%",
          flex: 0,
          marginBottom: 20,
        },
      ]}
      onPress={onPress}
    >
      <PomoIcon
        name={item.iconName}
        size={60}
        color={selected ? colors().darkGrey : colors().grey}
      />
      <View
        style={{ justifyContent: "center", height: 40, marginHorizontal: 10 }}
      >
        <AppText
          style={[
            styles.modalName,
            { color: selected ? colors().lightGrey : colors().grey },
          ]}
          numberOfLines={2}
        >
          {item.title}
        </AppText>
      </View>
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
    textAlign: "center",
    fontSize: 15,
  },
});

export {
  PomoIcon,
  PomodoroDrawer,
  PomodoroHome,
  PomodoroModal,
  PomodoroImport,
};
