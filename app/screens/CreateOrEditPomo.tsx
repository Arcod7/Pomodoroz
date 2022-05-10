import React, { useState, useEffect } from "react";
import { View, StyleSheet, Keyboard } from "react-native";
import Modal from "react-native-modal";
import { FAB, TextInput } from "react-native-paper";
import AppText from "../components/AppText";
import Icon from "../components/Icon";
import ModalContainer from "../components/ModalContainer";
import SelectableItemList from "../components/SelectableItemList";
import colors from "../config/colors";
import pSBC from "shade-blend-color";
import { createPomoDataColors } from "../config/data/data";
import AddIcon from "./AddIcon";

type selectableItem = {
  id: string | boolean;
  content: string;
  selected: boolean;
};

export type { selectableItem };

export default function CreateOrEditPomo({
  isVisible,
  closeModal,
  edit,
  onCreateOrEdit,
  pomoName,
  setPomoName,
  selectedIcon,
  selectedColor,
  handleDeleteIcon,
  setSelectedColor,
  setSelectedIcon,
  createPomoDataIconsState,
  handleNewIcon,
}: {
  isVisible: boolean;
  closeModal: () => void;
  edit: boolean;
  onCreateOrEdit: () => void;
  pomoName: string;
  setPomoName: (pomoName: string) => void;
  selectedIcon: selectableItem;
  selectedColor: selectableItem;
  handleDeleteIcon: (id: string | boolean) => void;
  setSelectedColor: (color: selectableItem) => void;
  setSelectedIcon: (icon: selectableItem) => void;
  createPomoDataIconsState: [];
  handleNewIcon: (iconName: string) => void;
}) {
  const [elevationFAB, setElevationFAB] = useState(6);

  const [addIconVisible, setAddIconVisible] = useState(false);

  const [keyboardVisible, setKeyboardVisible] = useState(false);
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      () => setKeyboardVisible(true)
    );
    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      () => setKeyboardVisible(false)
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);
  return (
    <Modal
      isVisible={isVisible}
      style={{ margin: 0 }}
      animationIn="slideInRight"
      animationOut="slideOutRight"
      onRequestClose={closeModal}
    >
      <AddIcon
        isVisible={addIconVisible}
        closeModal={() => setAddIconVisible(false)}
        handleNewIcon={handleNewIcon}
        selectedColor={selectedColor}
      />
      <ModalContainer
        title={edit ? "Edit this Pomo" : "Create a Pomo"}
        onClosePress={closeModal}
        doneButtonName={edit ? "Edit" : "Create"}
        onDonePress={onCreateOrEdit}
      >
        <View style={styles.containerCreatePomo}>
          <TextInput
            // onBlur={() => console.log("dismis")}
            blurOnSubmit
            mode="outlined"
            label="Name"
            placeholder="Enter a name..."
            value={pomoName}
            onChangeText={text => setPomoName(text)}
            selectionColor={colors().secondarySoft}
            outlineColor={colors().transp}
            activeOutlineColor={colors().darkerGrey}
            autoComplete={false}
            style={[
              styles.containerSelect,
              {
                paddingLeft: 55,
                fontSize: 20,
                backgroundColor: pSBC(0.4, selectedColor.content),
              },
            ]}
            theme={{ colors: { text: colors().black } }}
            left={
              <TextInput.Icon
                name={() => (
                  <Icon
                    name={selectedIcon.content}
                    size={70}
                    style={{
                      backgroundColor: selectedColor.content,
                    }}
                    color={colors().black}
                  />
                )}
                style={{
                  marginRight: 90,
                  height: 60,
                  width: 60,
                  borderRadius: 20,
                }}
              />
            }
          />
          <View style={[styles.containerSelectColor, styles.containerSelect]}>
            <AppText style={{ color: colors().darkGrey, marginLeft: 3 }}>
              Color
            </AppText>
            <SelectableItemList
              isColors
              setState={setSelectedColor}
              data={createPomoDataColors}
              itemStyle={{
                borderRadius: 10,
                marginRight: 5,
                justifyContent: "center",
                alignItems: "center",
                width: 30,
                height: 30,
              }}
              initialSelectedItem={selectedColor}
            />
          </View>

          <View style={[styles.containerSelectIcon, styles.containerSelect]}>
            <AppText style={{ color: colors().darkGrey, marginLeft: 5 }}>
              Icon
            </AppText>
            <SelectableItemList
              isIcons
              selectedColor={selectedColor.content}
              setState={setSelectedIcon}
              data={createPomoDataIconsState}
              numColumns={5}
              itemStyle={{
                borderRadius: 15,
                margin: 3,
                justifyContent: "center",
                alignItems: "center",
                width: "18%",
                aspectRatio: 1 / 1,
              }}
              initialSelectedItem={selectedIcon}
              deletableItems
              handleDelete={id => handleDeleteIcon(id)}
            />
            {!keyboardVisible && (
              <FAB
                style={{
                  alignSelf: "center",
                  position: "absolute",
                  bottom: 15,
                  right: 15,
                  borderRadius: 20,
                  elevation: elevationFAB,
                  backgroundColor: selectedColor.content,
                }}
                onPress={() => {
                  setAddIconVisible(true);
                }}
                icon={"plus"}
                small
                // color={colors().white}
              />
              // <AppButton
              //   style={{
              //     alignSelf: "center",
              //     position: "absolute",
              //     bottom: 15,
              //     right: 15,
              //     borderRadius: 20,
              //   }}
              //   haveShadow
              //   onPress={() => {
              //     setAddIconVisible(true);
              //   }}
              //   iconName={"plus"}
              //   iconColor={colors().white}
              //   iconBackgroundColor={selectedColor.content}
              //   iconSize={45}
              // />
            )}
          </View>
        </View>
      </ModalContainer>
    </Modal>
  );
}
const styles = StyleSheet.create({
  containerCreatePomo: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    padding: 13,
  },
  containerSelect: {
    width: "100%",
    borderRadius: 15,
    marginBottom: 15,
    padding: 10,
  },
  containerSelectColor: {
    height: 80,
    borderWidth: 2,
    borderColor: colors().softGrey,
  },
  containerSelectIcon: {
    flex: 1,
    borderWidth: 2,
    borderColor: colors().softGrey,
  },
  containerSelectName: {
    height: 70,
    alignItems: "center",
    flexDirection: "row",
  },
});
