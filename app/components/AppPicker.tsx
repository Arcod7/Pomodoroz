import React, { useState } from "react";
import {
  FlatList,
  Modal,
  StyleSheet,
  TouchableNativeFeedback,
  View,
} from "react-native";
import colors from "../config/colors";
import AppButton from "./AppButton";
import AppText from "./AppText";
import Icon from "./Icon";
import { PomodoroEdit, PomodoroModal } from "./PomodoroItem";
import Screen from "./Screen";

export default function AppPicker({
  items,
  onSelectItem,
  selectedItem,
}: {
  onSelectItem: boolean;
  selectedItem: {
    icon: { name: string; backgroundColor: string };
    id: number;
    name: string;
  };
}) {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <>
      <TouchableNativeFeedback onPress={() => setModalVisible(true)}>
        <View style={styles.container}>
          <PomodoroEdit
            iconName={selectedItem.icon.name}
            backgroundColor={selectedItem.icon.backgroundColor}
          />
          <AppText style={styles.text}>{selectedItem.name}</AppText>
          <Icon name="chevron-down" size={40} color={colors.grey} />
        </View>
      </TouchableNativeFeedback>
      <Modal visible={modalVisible} animationType="slide">
        <Screen>
          <AppButton
            iconName={"close-box-outline"}
            iconSize={65}
            iconColor={colors.darkerGrey}
            iconBackgroundColor={"#2299AA"}
            style={{
              width: "90%",
              borderRadius: 100,
              height: 70,
              // backgroundColor: "#2277CCA9",
              alignSelf: "center",
            }}
            onPress={() => setModalVisible(false)}
          />
          <FlatList
            data={items}
            numColumns={3}
            keyExtractor={item => item.id.toString()}
            columnWrapperStyle={{
              justifyContent: "space-around",
            }}
            renderItem={({ item }) => (
              <PomodoroModal
                item={item}
                onPress={() => {
                  setModalVisible(false);
                  onSelectItem(item);
                }}
              />
            )}
          />
        </Screen>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "65%",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 25,
    backgroundColor: colors.dark,
    flexDirection: "row",
    padding: 10,
    marginRight: 10,
  },
  text: { flex: 1, fontSize: 27, fontWeight: "bold", color: colors.lightGrey },
});
