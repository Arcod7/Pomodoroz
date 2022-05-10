import React, { useState } from "react";
import { View } from "react-native";
import Modal from "react-native-modal";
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
  const [selectedIconInSelection, setSelectedIconInSelection] = useState(
    createPomoIconSelection[0]
  );
  return (
    <Modal
      isVisible={isVisible}
      animationIn="slideInRight"
      animationOut="slideOutRight"
      onRequestClose={closeModal}
      style={{ margin: 0 }}
    >
      <ModalContainer
        title="Choose a new Icon"
        onClosePress={closeModal}
        doneButtonName="Add"
        onDonePress={() => {
          handleNewIcon(selectedIconInSelection.content), closeModal();
        }}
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
            initialSelectedItem={selectedIconInSelection}
          />
        </View>
      </ModalContainer>
    </Modal>
  );
}
