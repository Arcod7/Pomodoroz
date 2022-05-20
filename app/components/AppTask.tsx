import React, { useContext, useRef, useState } from "react";
import { TouchableNativeFeedback, View } from "react-native";
import { CountdownCircleTimer } from "react-native-countdown-circle-timer";
import {
  Button,
  Dialog,
  Portal,
  Snackbar,
  TextInput,
} from "react-native-paper";
import { ThemeContext } from "../../context-store/context";
import colors from "../config/colors";
import AppButton from "./AppButton";
import AppText from "./AppText";
import TaskDialog from "./TaskDialog";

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
        // backgroundColor: "dodgerblue",
        flexDirection: "row",
        alignItems: "center",
      }}
    >
      <AppButton
        iconName={done ? "check-box" : "check-box-outline-blank"}
        iconSize={40}
        iconCommunity={false}
        iconColor={theme == "light" ? colors(theme).onSurface : color}
        nativeFeedback
        onPress={handleButton}
        iconStyle={{ opacity: done ? 0.4 : 0.9 }}
      />
      <TouchableNativeFeedback onPress={() => setModifyVisible(true)}>
        <View
          style={{
            paddingVertical: 8,
            padding: 3,
            height: "100%",
            width: "77%",
          }}
        >
          <AppText
            style={{
              fontSize: 16,
              color: colors(theme).onSurface,
              opacity: done ? 0.4 : 0.9,
              // textAlignVertical: "center",
            }}
          >
            {/* {id}  */}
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
          right: -10,
          backgroundColor: colors(theme).surface(6),
          elevation: 6,
        }}
        theme={{ colors: { accent: colors(theme).secondary } }}
      >
        <View style={{ flex: 1, flexDirection: "row" }}>
          <CountdownCircleTimer
            isPlaying={deleting.current}
            duration={2}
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
