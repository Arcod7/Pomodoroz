import React, { useContext, useRef, useState } from "react";
import { TouchableNativeFeedback, View } from "react-native";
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
  const [textInput, setTextInput] = useState("");
  const deleting = useRef(false);
  const onToggleSnackBar = () => {
    setVisible(!visible);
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
      <TouchableNativeFeedback
        onPress={() => {
          setTextInput(text);
          setModifyVisible(true);
        }}
      >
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
            <Dialog
              visible={modifyVisible}
              onDismiss={() => setModifyVisible(false)}
            >
              <Dialog.Title>
                {language == "french" ? "Modification de " : "Editing "}
                {text}
              </Dialog.Title>
              <Dialog.Content>
                <TextInput
                  autoFocus
                  placeholder={"Edit " + text}
                  defaultValue={textInput}
                  maxLength={29}
                  onChangeText={text => setTextInput(text)}
                  // keyboardType="visible-password" //! IT FIXES A REALLY STRANGE BUG OF DUPLICATION LOL
                  onSubmitEditing={() => {
                    setModifyVisible(false);
                    if (textInput != text) {
                      onChangeText(textInput);
                    }
                  }}
                  style={{ backgroundColor: colors().transp }}
                  underlineColor={colors().transp}
                  activeUnderlineColor={colors().transp}
                  selectionColor={colors(theme).secondaryLight}
                />
              </Dialog.Content>
              <Dialog.Actions>
                <Button
                  color={colors(theme).secondary}
                  onPress={() => setModifyVisible(false)}
                >
                  {language == "french" ? "Annuler" : "Cancel"}
                </Button>
                <Button
                  color={colors(theme).secondary}
                  disabled={!!!textInput || textInput == text}
                  onPress={() => {
                    setModifyVisible(false);
                    onChangeText(textInput);
                  }}
                  mode="contained"
                >
                  {language == "french" ? "Modifier" : "Edit"}
                </Button>
              </Dialog.Actions>
            </Dialog>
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
        onDismiss={onDismissSnackBar}
        action={{
          label: language == "french" ? "Annuler" : "Cancel",
          onPress: () => {
            deleting.current = false;
          },
        }}
        duration={1500}
        style={{
          right: -10,
          backgroundColor: colors(theme).surface(6),
          elevation: 6,
        }}
        theme={{ colors: { accent: colors(theme).secondary } }}
      >
        <AppText
          style={{
            color: colors(theme).primary,
            fontSize: 15,
            fontWeight: "bold",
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
            ({text.slice(0, 13) == text ? text : text.slice(0, 13) + "..."})
          </AppText>
        </AppText>
      </Snackbar>
    </View>
  );
}
