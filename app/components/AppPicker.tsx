import React, { useState } from "react";
import {
  Button,
  FlatList,
  Modal,
  StyleSheet,
  TouchableNativeFeedback,
  View,
} from "react-native";
import colors from "../config/colors";
import AppText from "./AppText";
import Icon from "./Icon";
import PickerItem from "./PickerItem";
import Screen from "./Screen";

export default function AppPicker({
  baseItem,
  items,
  onSelectItem,
  selectedItem,
  width,
}: {
  baseItem: {
    backgroundColor: string;
    iconName: string;
    id: number;
    label: string;
  };
  items: object;
  onSelectItem: boolean;
  selectedItem: {
    backgroundColor: string;
    iconName: string;
    id: number;
    label: string;
  };
  width: string | number;
}) {
  const [modalVisible, setModalVisible] = useState(false);

  // console.log(selectedItem);

  return (
    <>
      <TouchableNativeFeedback onPress={() => setModalVisible(true)}>
        <View style={[styles.container, { width }]}>
          {
            <Icon
              style={styles.icon}
              name={selectedItem ? selectedItem.iconName : baseItem.iconName}
              size={50}
              color={colors.darkGrey}
              backgroundColor={
                selectedItem
                  ? selectedItem.backgroundColor
                  : baseItem.backgroundColor
              }
            />
          }
          <AppText style={styles.text}>
            {selectedItem ? selectedItem.label : baseItem.label}
          </AppText>
          <Icon name="chevron-down" size={40} color={colors.darkGrey} />
        </View>
      </TouchableNativeFeedback>
      <Modal visible={modalVisible} animationType="slide">
        <Screen>
          <Button title="Close" onPress={() => setModalVisible(false)} />
          <FlatList
            data={items}
            numColumns={3}
            keyExtractor={item => item.id.toString()}
            columnWrapperStyle={{
              justifyContent: "space-around",
            }}
            renderItem={({ item }) => (
              <PickerItem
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
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 25,
    // backgroundColor: colors.secondary,
    flexDirection: "row",
    padding: 8,
  },
  icon: { marginRight: 5 },
  text: { flex: 1, fontSize: 27, fontWeight: "bold" },
});
