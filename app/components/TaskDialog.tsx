import React, { useContext, useEffect, useState } from "react";
import { Button, Dialog, TextInput } from "react-native-paper";
import { ThemeContext } from "../../context-store/context";
import colors from "../config/colors";

function TaskDialog({
  visible = false,
  close,
  handleAction,
  editedText = "",
}: {
  visible: boolean;
  close: () => void;
  handleAction: (textInput: string) => void;
  editedText: string;
}) {
  const { theme, language } = useContext(ThemeContext);
  const editMode = !!editedText;
  const [textInput, setTextInput] = useState(editedText);
  useEffect(() => {
    setTextInput(editMode ? editedText : "");
  }, [visible]);
  return (
    <Dialog
      visible={visible}
      onDismiss={close}
      style={{ backgroundColor: colors(theme).surface(8), top: -130 }}
    >
      {editMode && (
        <Dialog.Title style={{ color: colors(theme).onSurfaceMediumEmphasis }}>
          {language == "french" ? "Modification de " : "Editing "}
          {editedText}
        </Dialog.Title>
      )}
      <Dialog.Content>
        <TextInput
          autoFocus
          placeholder={
            editMode
              ? editedText
              : language == "french"
              ? "Nouvelle tâche..."
              : "New task..."
          }
          defaultValue={textInput}
          maxLength={29}
          onChangeText={text => setTextInput(text)}
          // keyboardType="visible-password" //! IT FIXES A REALLY STRANGE BUG OF DUPLICATION LOL
          onSubmitEditing={() => handleAction(textInput)}
          style={{ backgroundColor: colors().transp }}
          theme={{
            colors: {
              text: colors(theme).onSurface,
              placeholder: colors(theme).onSurfaceDisabled,
            },
          }}
          underlineColor={colors().transp}
          activeUnderlineColor={colors().transp}
          selectionColor={colors(theme).secondaryLight}
        />
      </Dialog.Content>
      <Dialog.Actions>
        <Button color={colors(theme).secondary} onPress={close}>
          {language == "french" ? "Annuler" : "Cancel"}
        </Button>
        <Button
          color={colors(theme).secondary}
          disabled={!!!textInput || textInput == editedText}
          onPress={() => handleAction(textInput)}
          mode="contained"
        >
          {editMode
            ? language == "french"
              ? "Modifier"
              : "Edit"
            : language == "french"
            ? "Ajouter"
            : "Add"}
        </Button>
      </Dialog.Actions>
    </Dialog>
  );
}

export default TaskDialog;
