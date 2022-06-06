import React, { useContext, useRef, useState } from "react";
import { Pressable, TouchableNativeFeedback, View } from "react-native";
import { CountdownCircleTimer } from "react-native-countdown-circle-timer";
import { Portal, Snackbar } from "react-native-paper";
import { ThemeContext } from "../../context-store/context";
import colors from "../config/colors";
import AppButton from "./AppButton";
import AppText from "./AppText";
import TaskDialog from "./TaskDialog";
import BouncyCheckbox from "react-native-bouncy-checkbox";

export default function AppTask({
  done = false,
  text = "",
  id = "",
  handleDelete = () => null,
  handleButton = () => null,
  onChangeText = text => null,
  color = "#FFFFFF",
}: {
  done: boolean;
  text: string;
  id: string;
  handleDelete: () => void;
  handleButton: () => void;
  onChangeText: (text: string) => void;
  color: string;
}) {
  const { theme, language } = useContext(ThemeContext);
  const [visible, setVisible] = useState(false);
  const [modifyVisible, setModifyVisible] = useState(false);
  const deleting = useRef(false);
  const onToggleSnackBar = () => {
    setVisible(true);
    deleting.current = true;
  };
  function onDismissSnackBar() {
    if (deleting.current) {
      handleDelete();
    }
    deleting.current = false;
    setVisible(false);
  }

  return (
    <View
      style={{
        width: "100%",
        height: "auto",
        padding: 10,
        flexDirection: "row",
        alignItems: "center",
      }}
    >
      <BouncyCheckbox
        TouchableComponent={Pressable}
        hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
        size={22}
        style={{ opacity: done ? 0.4 : 0.9, marginLeft: 8 }}
        fillColor={
          theme == "light" ? colors(theme).onSurfaceMediumEmphasis : color
        }
        disableText
        iconStyle={{ borderRadius: 3, borderWidth: 2 }}
        onPress={(isChecked: boolean) => (visible ? {} : handleButton())}
        isChecked={done}
        bounceFriction={4}
      />
      <TouchableNativeFeedback
        onPress={() => setModifyVisible(true)}
        disabled={visible}
        background={TouchableNativeFeedback.Ripple(
          theme == "dark" ? color + "30" : colors().black + "20",
          false
        )}
      >
        <View
          style={{
            paddingVertical: 3,
            marginLeft: 7,
            paddingLeft: 5,
            height: "100%",
            width: "77%",
          }}
        >
          <AppText
            style={{
              fontSize: 16,
              color: colors(theme).onSurface,
              opacity: done ? 0.4 : 0.9,
              textDecorationLine: done ? "line-through" : "none",
            }}
          >
            {text}
          </AppText>
          <Portal>
            <TaskDialog
              visible={modifyVisible}
              close={() => setModifyVisible(false)}
              editedText={text}
              handleAction={textInput => {
                setModifyVisible(false);
                if (textInput != text) {
                  onChangeText(textInput);
                }
              }}
            />
          </Portal>
        </View>
      </TouchableNativeFeedback>
      <AppButton
        iconName="close"
        iconSize={40}
        iconColor={colors(theme).onSurface}
        nativeFeedback
        style={{ right: 10, position: "absolute" }}
        onPress={onToggleSnackBar}
        iconStyle={{ opacity: done ? 0.4 : 0.6 }}
        disabled={visible}
      />
      <Snackbar
        visible={visible}
        onDismiss={() => null}
        action={{
          label: language == "french" ? "Annuler" : "Cancel",
          onPress: () => {
            setVisible(false);
            deleting.current = false;
          },
        }}
        style={{
          right: -8,
          bottom: -8,
          backgroundColor: colors(theme).surface(6),
          elevation: 6,
          height: 45,
        }}
        theme={{ colors: { accent: colors(theme).secondary } }}
      >
        <View style={{ flex: 1, flexDirection: "row" }}>
          <CountdownCircleTimer
            isPlaying={deleting.current}
            duration={3}
            onComplete={onDismissSnackBar}
            colors={colors(theme).primary}
            size={20}
            strokeWidth={2}
          >
            {({ remainingTime }) => (
              <AppText
                style={{
                  fontSize: 10,
                  color: colors(theme).onSurfaceMediumEmphasis,
                }}
              >
                {remainingTime}
              </AppText>
            )}
          </CountdownCircleTimer>
          <AppText
            style={{
              color: colors(theme).primary,
              fontSize: 15,
              fontWeight: "bold",
              marginLeft: 5,
            }}
          >
            {language == "french" ? "Suppression" : "Suppression"}
            <AppText
              style={{
                fontSize: 13,
                fontWeight: "normal",
                color: colors(theme).grey,
              }}
            >
              {" "}
              ({text.slice(0, 13) == text ? text : text.slice(0, 11) + "..."})
            </AppText>
          </AppText>
        </View>
      </Snackbar>
    </View>
  );
}
