import React, { useContext, useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import colors from "../config/colors";
import AppText from "./AppText";
import Icon from "./Icon";
import pSBC from "shade-blend-color";
import { Checkbox, FAB } from "react-native-paper";
import { ThemeContext } from "../../context-store/context";
import { screenWidth } from "../config/utils";
import { pomoType, singlePomoData } from "../config/data/data";

function PomoIcon({
  name,
  size,
  color = colors().darkGrey,
}: {
  name: string;
  size: number;
  color?: string;
}) {
  return <Icon name={name} size={size} color={color} />;
}

function PomodoroDrawer({
  item,
  onPress,
  onLongPress,
  width = 104,
  active = false,
  viewed = false,
  inSelection = false,
  isSelected = false,
}: {
  item: singlePomoData;
  onPress: () => void;
  onLongPress: () => void;
  width: number;
  active: boolean;
  viewed: boolean;
  inSelection: boolean;
  isSelected: boolean;
}) {
  const { theme } = useContext(ThemeContext);
  return (
    <TouchableOpacity
      style={[
        {
          width,
          aspectRatio: 1 / 1,
          borderRadius: 20,
          justifyContent: "center",
          alignItems: "center",
          padding: 1,
          marginRight: 15,
          backgroundColor: pSBC(
            theme == "light" ? 0.4 : -0.15,
            item.pomoType.backgroundColor
          )!,
          elevation: 1,
        },
        theme == "dark" && {
          backgroundColor: colors(theme).surface(4)!,
          borderWidth: 2,
          borderColor: item.pomoType.backgroundColor,
          padding: 0,
        },
        active && {
          borderWidth: theme == "light" ? 4 : 5,
          borderColor: colors(theme).primary, //? item.pomoType.backgroundColor + "C5",
        },
      ]}
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={200}
    >
      {inSelection && (
        <View
          style={[
            { position: "absolute" },
            theme == "light" ? { top: 3, left: 3 } : { top: 1, left: 1 },
          ]}
        >
          <Checkbox
            status={isSelected ? "checked" : "unchecked"}
            color={
              theme == "light"
                ? colors(theme).secondary
                : colors(theme).secondaryLight
            }
            uncheckedColor={
              theme == "light"
                ? colors(theme).secondaryLight
                : colors(theme).secondary
            }
          />
        </View>
      )}
      {viewed && (
        <Icon
          name="eye"
          color={colors(theme).onSurfaceDisabled}
          style={{ position: "absolute", right: 4, top: 0 }}
          size={35}
        />
      )}
      <PomoIcon
        name={item.pomoType.iconName}
        size={60}
        color={
          theme == "light"
            ? colors().onSurfaceHighEmphasis
            : item.pomoType.backgroundColor
        }
      />
      <View style={{ width: "80%", alignItems: "center" }}>
        <AppText
          style={[
            styles.homeTitle,
            {
              color:
                theme == "light"
                  ? colors().onSurfaceHighEmphasis
                  : item.pomoType.backgroundColor,
            },
          ]}
        >
          {item.pomoType.title}
        </AppText>
      </View>
    </TouchableOpacity>
  );
}

function PomodoroHome({
  iconName,
  color,
}: {
  iconName: string;
  color: string;
}) {
  const { theme } = useContext(ThemeContext);
  return (
    <View
      style={[
        {
          marginRight: 12,
          padding: 5,
          backgroundColor: color,
          borderRadius: 15,
          elevation: 4,
        },
        theme == "dark" && {
          backgroundColor: colors(theme).surface(4)!,
          borderWidth: 3,
          borderColor: color,
          padding: 2,
        },
      ]}
    >
      <PomoIcon
        name={iconName}
        size={50}
        color={theme == "light" ? colors().onSurface : color}
      />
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
  itemHeight = 100,
  iconSize = 70,
  textSize = 15,
}: {
  item: pomoType;
  onPress?: () => void;
  deleteMode?: boolean;
  handleDelete?: () => void;
  handleCancelDelete?: () => void;
  handleEdit?: () => void;
  onLongPress?: () => void;
  shouldBeDeleted?: boolean;
  childrenWidth?: number;
  itemWidth?: number;
  itemHeight?: number;
  iconSize?: number;
  textSize?: number;
}) {
  const { theme } = useContext(ThemeContext);
  const [elevation, setElevation] = useState(6);
  return (
    <View
      style={{
        width: childrenWidth,
        alignItems: "center",
        // justifyContent: "space-between",
        opacity: 1,
      }}
    >
      <TouchableOpacity
        style={[
          styles.modalTouchableContainer,
          {
            backgroundColor:
              theme == "light"
                ? shouldBeDeleted
                  ? pSBC(0.7, pSBC(-0.2, item.backgroundColor)!)!
                  : item.backgroundColor
                : colors(theme).surface(2)!,
            width: itemWidth,
            height: itemHeight,
            elevation: 1,
          },
        ]}
        onPress={onPress}
        onLongPress={onLongPress}
        activeOpacity={deleteMode ? 1 : 0.4}
        disabled={deleteMode}
      >
        <View
          style={[
            {
              justifyContent: "space-around",
              alignItems: "center",
              flex: 1,
              borderRadius: 15,
            },
            theme == "dark" && {
              borderWidth: 3,
              borderColor: shouldBeDeleted
                ? colors(theme).onSurfaceDisabled
                : item.backgroundColor,
            },
          ]}
        >
          <PomoIcon
            name={item.iconName}
            size={iconSize}
            color={
              shouldBeDeleted
                ? colors(theme).onSurfaceDisabled
                : theme == "light"
                ? colors(theme).onSurfaceHighEmphasis
                : item.backgroundColor
            }
          />
          <View
            style={{
              justifyContent: "center",
              height: itemWidth / 2,
              marginHorizontal: textSize / 2,
              top: 0,
            }}
          >
            <AppText
              style={[
                {
                  textAlign: "center",
                  fontSize: textSize,
                  color: shouldBeDeleted
                    ? colors(theme).onSurfaceDisabled
                    : theme == "light"
                    ? colors(theme).onSurfaceHighEmphasis
                    : item.backgroundColor,
                  fontWeight: theme == "dark" ? "bold" : "normal",
                },
              ]}
              numberOfLines={2}
            >
              {item.title}
            </AppText>
          </View>
        </View>
        {deleteMode && item.id != 0 && (
          <>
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
                  elevation: theme == "light" ? elevation : 0,
                  backgroundColor: shouldBeDeleted
                    ? colors(theme).grey
                    : theme == "light"
                    ? colors(theme).error
                    : colors(theme).darkGrey,
                  opacity: 1,
                },
              ]}
              icon={!shouldBeDeleted ? "close" : "keyboard-backspace"}
              color={
                theme == "light"
                  ? colors(theme).onError
                  : shouldBeDeleted
                  ? colors(theme).onError
                  : colors(theme).error
              }
              size="small"
            />
            {!shouldBeDeleted && (
              <TouchableOpacity onPress={handleEdit} style={styles.editButton}>
                <Icon
                  name="pencil"
                  color={colors(theme).onSurfaceHighEmphasis}
                  size={35}
                />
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
} : {
  item: pomoType;
  onPress?: () => void;
  selected?: boolean;
}) {
  const { theme } = useContext(ThemeContext);
  const width = screenWidth / 4.5;
  const height = width * (4 / 3);
  return (
    <TouchableOpacity
      style={[
        styles.modalTouchableContainer,
        {
          justifyContent: "space-around",
          alignItems: "center",
          elevation: 1,
          // backgroundColor: !selected
          //   ? item.backgroundColor
          //   : pSBC(0.9, pSBC(-0.2, item.backgroundColor)),
          backgroundColor:
            theme == "light"
              ? !selected
                ? pSBC(0.7, pSBC(-0.2, item.backgroundColor)!)!
                : item.backgroundColor
              : colors(theme).surface(2)!,
          width, //"23%",
          height,
          flex: 0,
          marginBottom: 8,
        },
        theme == "dark" && {
          borderWidth: 3,
          borderColor: selected
            ? item.backgroundColor
            : pSBC(-0.6, item.backgroundColor)!,
        },
      ]}
      onPress={onPress}
    >
      <PomoIcon
        name={item.iconName}
        size={55}
        color={
          theme == "light"
            ? selected
              ? colors(theme).onSurfaceHighEmphasis!
              : colors(theme).onSurfaceDisabled!
            : selected
            ? item.backgroundColor
            : pSBC(-0.6, item.backgroundColor)!
        }
      />
      <View
        style={{ justifyContent: "center", height: 40, marginHorizontal: 10 }}
      >
        <AppText
          style={{
            textAlign: "center",
            fontSize: 12,
            color:
              theme == "light"
                ? selected
                  ? colors(theme).onSurfaceHighEmphasis
                  : colors(theme).onSurfaceDisabled
                : selected
                ? item.backgroundColor
                : pSBC(-0.5, item.backgroundColor),
            fontWeight: theme == "dark" ? "bold" : "normal",
          }}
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
    top: 3,
    left: 3,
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
    borderRadius: 15,
    zIndex: 1,
  },
});

export {
  PomoIcon,
  PomodoroDrawer,
  PomodoroHome,
  PomodoroModal,
  PomodoroImport,
};
