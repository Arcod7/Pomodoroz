import React, { useRef, useState } from "react";
import {
  TextInput,
  Touchable,
  TouchableNativeFeedback,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { Button, Dialog, Portal, Snackbar } from "react-native-paper";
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
}) {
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
        roundFeedback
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
              <Dialog.Content>
                <TextInput
                  autoFocus
                  placeholder="Modifier le nom"
                  value={textInput}
                  maxLength={29}
                  onChangeText={text => setTextInput(text)}
                  keyboardType="visible-password" //! IT FIXES A REALLY STRANGE BUG OF DUPLICATION LOL
                />
              </Dialog.Content>
              <Dialog.Actions>
                <Button
                  color={colors.secondary}
                  onPress={() => setModifyVisible(false)}
                >
                  Annuler
                </Button>
                <Button
                  color={colors.secondary}
                  disabled={!!!textInput || textInput == text}
                  onPress={() => {
                    setModifyVisible(false);
                    onChangeText(textInput);
                  }}
                >
                  MODIFIER
                </Button>
              </Dialog.Actions>
            </Dialog>
          </Portal>
        </View>
      </TouchableNativeFeedback>
      <AppButton
        iconName="close"
        iconSize={40}
        roundFeedback
        style={{ right: 10, position: "absolute" }}
        onPress={onToggleSnackBar}
        iconStyle={{ opacity: done ? 0.4 : 0.6 }}
      />
      <Snackbar
        visible={visible}
        onDismiss={onDismissSnackBar}
        action={{
          label: "Annuler",
          onPress: () => {
            deleting.current = false;
          },
        }}
        duration={1500}
        style={{ right: -10, backgroundColor: colors.white }}
      >
        <AppText
          style={{ color: colors.primary, fontSize: 15, fontWeight: "bold" }}
        >
          Suppression
          <AppText
            style={{
              fontSize: 13,
              fontWeight: "normal",
              color: colors.grey,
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
