import React, { useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import AppButton from "../components/AppButton";
import AppPicker from "../components/AppPicker";
import AppText from "../components/AppText";
import Icon from "../components/Icon";
import Screen from "../components/Screen";
import colors from "../config/colors";

const initialData = [
  {
    backgroundColor: "rgb(255, 128, 0)",
    iconName: "desktop-mac-dashboard",
    id: 0,
    label: "Programmation",
  },
  {
    backgroundColor: "rgb(191, 64, 63)",
    iconName: "dumbbell",
    id: 1,
    label: "Sport",
  },
  {
    backgroundColor: "rgb(137, 60, 137)",
    iconName: "shower-head",
    id: 2,
    label: "Douche",
  },
  {
    backgroundColor: "rgb(63, 63, 191)",
    iconName: "piano",
    id: 3,
    label: "Piano",
  },
  {
    backgroundColor: "rgb(0, 127, 255)",
    iconName: "cube-outline",
    id: 4,
    label: "Minecraft",
  },
];

const otherData = [
  {
    id: 7,
    hour: "18h00",
    label: "IT'S WORKING DUUUUUUUUUDE ",
    iconName: "drag-horizontal-variant",
    backgroundColor: "#008844",
  },
];

export default function PomodoroEdit({
  navigation,
  route: {
    params: { item, data, setData },
  },
}) {
  const [category, setCategory] = useState(item);
  const [modalData, setModalData] = useState(initialData);

  return (
    <Screen>
      <View style={styles.header}>
        <AppButton
          onPress={() => navigation.goBack()}
          iconName="arrow-left"
          iconColor={colors.black}
          iconSize={60}
          roundFeedback={true}
        ></AppButton>
        <AppPicker
          selectedItem={category}
          onSelectItem={item => setCategory(item)}
          items={modalData}
          width="65%"
        />

        <TouchableOpacity
          onPress={() => {
            const newItem = category;
            newItem.id = data.length + 1;
            console.log(newItem);

            const newData = [...data, newItem];
            setData(newData);
            navigation.goBack();
          }}
          style={{
            width: 50,
            height: 50,
          }}
        >
          <Icon
            name="check"
            color="greenyellow"
            backgroundColor="#00000040"
            size={50}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.time}>
        <AppText style={{ color: colors.lightGrey }}>Time</AppText>
        <AppText>{item ? item.hour : ""}</AppText>
      </View>
      <View style={styles.description}>
        <AppText style={styles.viewDescription}>Description</AppText>
      </View>
      <View style={styles.tasks}>
        <AppText style={styles.viewDescription}>Tasks</AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    width: "100%",
    height: 70,
    flexDirection: "row",
    alignItems: "center",
  },
  time: {
    height: 100,
    backgroundColor: "#019684",
  },
  description: {
    height: 100,
    backgroundColor: "#440662",
  },
  tasks: {
    flex: 1,
    backgroundColor: "#141299",
  },
  viewDescription: { color: colors.lightGrey },
});
