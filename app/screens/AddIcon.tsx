import React, { useContext, useState } from "react";
import { View, Modal } from "react-native";
import { ThemeContext } from "../../context-store/context";
import ModalContainer from "../components/ModalContainer";
import SelectableItemList from "../components/SelectableItemList";
import { createPomoIconSelection } from "../config/data/data";
import { selectableItem } from "./CreateOrEditPomo";

export default function AddIcon({
  isVisible,
  closeModal,
  handleNewIcon,
  selectedColor,
}: {
  isVisible: boolean;
  closeModal: () => void;
  handleNewIcon: (iconName: string) => void;
  selectedColor: selectableItem;
}) {
  const { language } = useContext(ThemeContext);
  const [selectedIconInSelection, setSelectedIconInSelection] = useState(
    createPomoIconSelection[0]
  );
  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={closeModal}
    >
      <ModalContainer
        title={
          language == "french" ? "Choisissez un icône" : "Choose a new icon"
        }
        onClosePress={closeModal}
        doneButtonName={language == "french" ? "Ajouter" : "Add"}
        onDonePress={() => {
          handleNewIcon(selectedIconInSelection.content), closeModal();
        }}
        doneButtonDisabled={false}
        doneButtonSecondary={false}
      >
        <View style={{ flex: 1, padding: 8 }}>
          <SelectableItemList
            iconSelection
            isIcons
            selectedColor={selectedColor.content}
            setState={setSelectedIconInSelection}
            data={createPomoIconSelection}
            numColumns={5}
            itemStyle={{
              borderRadius: 15,
              margin: 3,
              justifyContent: "center",
              alignItems: "center",
              width: "18%",
              aspectRatio: 1 / 1,
            }}
            selectedItem={selectedIconInSelection}
          />
        </View>
      </ModalContainer>
    </Modal>
  );
}
