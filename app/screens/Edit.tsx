import React, { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import AppButton from "../components/AppButton";
import AppDatePicker from "../components/AppDatePicker";
import AppPicker from "../components/AppPicker";
import AppText from "../components/AppText";
import Icon from "../components/Icon";
import Screen from "../components/Screen";
import colors from "../config/colors";

const initialData = [
  {
    icon: {
      name: "desktop-mac-dashboard",
      backgroundColor: "rgb(255, 128, 0)",
    },
    id: 0,
    name: "Programmation",
  },
  {
    icon: { name: "dumbbell", backgroundColor: "rgb(191, 64, 63)" },
    id: 1,
    name: "Sport",
  },
  {
    icon: { name: "shower-head", backgroundColor: "rgb(137, 60, 137)" },
    id: 2,
    name: "Douche",
  },
  {
    icon: { name: "piano", backgroundColor: "rgb(63, 63, 191)" },
    id: 3,
    name: "Piano",
  },
  {
    icon: { name: "cube-outline", backgroundColor: "rgb(0, 127, 255)" },
    id: 4,
    name: "Minecraft",
  },
];

const otherData = [
  {
    id: 7,
    hour: "18h00",
    name: "IT'S WORKING DUUUUUUUUUDE ",
    icon: { name: "drag-horizontal-variant", backgroundColor: "#008844" },
  },
];

export default function PomodoroEdit({
  navigation,
  route: {
    params: { item, data, setData, addMode = false },
  },
}) {
  const [category, setCategory] = useState(item);
  const [modalData, setModalData] = useState(initialData);
  const [hour, setHour] = useState(item?.hour);
  const [description, setDescription] = React.useState(item?.description);

  return (
    <Screen>
      <View style={styles.header}>
        <AppButton
          onPress={() => navigation.goBack()}
          iconName="arrow-left"
          iconColor={colors.lightGrey}
          iconSize={60}
          roundFeedback={true}
        ></AppButton>
        <AppPicker
          selectedItem={category}
          onSelectItem={item => setCategory(item)}
          items={modalData}
        />

        <TouchableOpacity
          onPress={() => {
            if (category.icon.name === "apps") {
              Alert.alert("Choisissez un pomodoro");
            } else if (typeof hour == "undefined") {
              Alert.alert("Choisissez une heure");
            } else {
              var newItem = category;
              newItem.hour = hour;
              newItem.description = description;
              if (addMode) {
                newItem.id = data.length;
                var newData = [...data, newItem];
              } else {
                newItem.id = item.id;
                var newData = data.map(d =>
                  d.id === newItem.id
                    ? newItem // { ...d, name: typeof d.name + "s hihi" }
                    : d
                );
              }
              setData(newData);
              navigation.goBack();
            }
          }}
          style={{ width: 50, height: 50 }}
        >
          <Icon
            name="check"
            color={colors.lightGreen}
            backgroundColor="#88888850"
            borderColor="greenyellow"
            borderWidth={2}
            size={55}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.time}>
        <AppText style={{ color: colors.lightGrey }}>Time</AppText>
        <AppText>
          Initial date :{" "}
          <Text style={{ fontWeight: "bold" }}>{item ? item.hour : ""}</Text> |
          Seleted Hour : <Text style={{ fontWeight: "bold" }}>{hour}</Text>
        </AppText>
        <AppDatePicker setHour={setHour} />
      </View>
      <View style={styles.description}>
        <View style={{ flex: 1 }}>
          <TextInput
            style={{
              fontSize: 18,
              color: colors.lightGrey,
              flex: 1,
              borderWidth: 3,
              padding: 12,
              margin: 7,
              borderRadius: 10,
            }}
            onChangeText={text => setDescription(text)}
            value={description}
            placeholder={"  Enter a description..."}
            multiline
            numberOfLines={4}
          />
        </View>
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
