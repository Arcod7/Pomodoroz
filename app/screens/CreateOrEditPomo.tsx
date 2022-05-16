import React, { useState, useEffect, useContext } from "react";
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
import { ThemeContext } from "../../context-store/context";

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
  handleDeleteIcon: (item: object) => void;
  setSelectedColor: (color: selectableItem) => void;
  setSelectedIcon: (icon: selectableItem) => void;
  createPomoDataIconsState: [];
  handleNewIcon: (iconName: string) => void;
}) {
  const { theme, language } = useContext(ThemeContext);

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
        title={
          edit
            ? language == "french"
              ? "Modifier ce Pomo"
              : "Edit this Pomo"
            : language == "french"
            ? "Créer un Pomo"
            : "Create a Pomo"
        }
        onClosePress={closeModal}
        doneButtonName={
          edit
            ? language == "french"
              ? "Modifier"
              : "Edit"
            : language == "french"
            ? "Créer"
            : "Create"
        }
        onDonePress={onCreateOrEdit}
      >
        <View style={styles.containerCreatePomo}>
          <TextInput
            label={language == "french" ? "Nom" : "Name"}
            placeholder={
              language == "french" ? "Entrer un nom..." : "Enter a name..."
            }
            mode="outlined"
            defaultValue={pomoName}
            onChangeText={text => setPomoName(text)}
            selectionColor={
              theme == "light"
                ? colors(theme).secondaryLight
                : colors(theme).onSurfaceLight
            }
            outlineColor={colors().transp}
            activeOutlineColor={
              theme == "light"
                ? colors(theme).onSurfaceMediumEmphasis
                : selectedColor.content
            }
            autoComplete={false}
            style={[
              styles.containerSelect,
              {
                paddingLeft: 55,
                fontSize: 20,
                fontWeight: "bold",
                backgroundColor:
                  theme == "light"
                    ? pSBC(0.4, selectedColor.content)
                    : colors(theme).surface(1),
              },
            ]}
            theme={{
              colors: {
                text:
                  theme == "light"
                    ? colors(theme).onSurfaceHighEmphasis
                    : selectedColor.content,
                placeholder: colors(theme).onSurfaceDisabled,
              },
            }}
            left={
              <TextInput.Icon
                name={() => (
                  <Icon
                    name={selectedIcon.content}
                    size={60}
                    style={[
                      theme == "light"
                        ? {
                            backgroundColor: selectedColor.content,
                          }
                        : {},
                    ]}
                    color={
                      theme == "light"
                        ? colors().onSurfaceHighEmphasis
                        : selectedColor.content
                    }
                  />
                )}
                style={[
                  {
                    marginRight: 90,
                    height: 60,
                    width: 60,
                    borderRadius: 15,
                  },
                  theme == "dark"
                    ? {
                        borderWidth: 2.5,
                        borderColor: selectedColor.content,
                        backgroundColor: colors(theme).surface(6),
                      }
                    : {},
                ]}
              />
            }
            blurOnSubmit
          />
          <View
            style={[
              styles.containerSelectColor,
              styles.containerSelect,
              {
                borderColor:
                  theme == "light" ? colors().softGrey : colors().transp,
                backgroundColor: colors(theme).surface(1),
                // elevation: 4,
              },
            ]}
          >
            <AppText
              style={{
                color: colors(theme).onSurfaceMediumEmphasis,
                marginLeft: 3,
              }}
            >
              {language == "french" ? "Couleur" : "Color"}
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

          <View
            style={[
              styles.containerSelectIcon,
              styles.containerSelect,
              {
                borderColor:
                  theme == "light" ? colors().softGrey : colors().transp,
                backgroundColor: colors(theme).surface(1),
              },
            ]}
          >
            <AppText
              style={{
                color: colors(theme).onSurfaceMediumEmphasis,
                marginLeft: 3,
              }}
            >
              {language == "french" ? "Icône" : "Icon"}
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
              handleDelete={(id, selected) => handleDeleteIcon(id, selected)}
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
                  setElevationFAB(12);
                  setAddIconVisible(true);
                  setTimeout(() => setElevationFAB(6), 200);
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
    // marginBottom: 15,
    padding: 10,
  },
  containerSelectColor: {
    marginTop: 10,
    height: 80,
    borderWidth: 2,
  },
  containerSelectIcon: {
    marginTop: 10,
    flex: 1,
    borderWidth: 2,
  },
  containerSelectName: {
    height: 70,
    alignItems: "center",
    flexDirection: "row",
  },
});
