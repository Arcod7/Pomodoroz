import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  FlatList,
  View,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from "react-native";
import AppButton from "../components/AppButton";
import AppText from "../components/AppText";
import Icon from "../components/Icon";
// import { TouchableWithoutFeedback } from "react-native-gesture-handler";
import { PomodoroHome, PomodoroHomeDetails } from "../components/PomodoroItem";
import Screen from "../components/Screen";
import colors from "../config/colors";
import { date, today } from "../config/date";
import routes from "../config/routes";

// const NUM_ITEMS = 10;

function ListItemSeparator() {
  return (
    <View
      style={{
        width: "80%",
        height: 5,
        // backgroundColor: colors.black,
        alignSelf: "center",
      }}
    />
  );
}

const init = (NUM_ITEMS: number) => {
  type Item = {
    id: number;
    name: string;
    hour: string;
    icon: { name: string; backgroundColor: string };
  };

  // const initialData: Item[] = [...Array(NUM_ITEMS)].map((d, index) => {
  //   const newIndex = index / 2 + 7;
  //   const backgroundColor = getColor(index, NUM_ITEMS);
  //   return {
  //     id: newIndex,
  //     hour:
  //       newIndex % 1 === 0
  //         ? "H " + String(newIndex)
  //         : "H " + String(Math.floor(newIndex)) + "•",
  //     label: "Test ",
  //     iconName: "drag-horizontal-variant",
  //     backgroundColor: backgroundColor,
  //   };
  // });

  return;
};

const NUM_ITEMS = 5;

const data = [
  {
    hour: "7h00",
    icon: {
      name: "desktop-mac-dashboard",
      backgroundColor: "rgb(255, 128, 0)",
    },
    id: 0,
    name: "Prog",
  },
  {
    hour: "7h30",
    icon: { name: "dumbbell", backgroundColor: "rgb(191, 64, 63)" },
    id: 1,
    name: "Sport",
    description: "SPPPOOOORRRTTT",
  },
  {
    hour: "8h00",
    icon: { name: "shower-head", backgroundColor: "rgb(137, 60, 137)" },
    id: 2,
    name: "Douche",
  },
  {
    hour: "8h30",
    icon: { name: "piano", backgroundColor: "rgb(63, 63, 191)" },
    id: 3,
    name: "Piano",
  },
  {
    hour: "9h00",
    icon: { name: "cube-outline", backgroundColor: "rgb(0, 127, 255)" },
    id: 4,
    name: "Minecraft",
  },
  {
    hour: "9h00",
    icon: { name: "cube-outline", backgroundColor: "rgb(0, 127, 255)" },
    id: 5,
    name: "Minecraft",
  },
  {
    hour: "9h00",
    icon: { name: "cube-outline", backgroundColor: "rgb(0, 127, 255)" },
    id: 6,
    name: "Minecraft",
  },
];

const initialData = data.slice(0, NUM_ITEMS);

const otherData = [
  {
    id: 7,
    hour: "18h00",
    name: "I'M NEW HEREEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE ",
    icon: { name: "drag-horizontal-variant", backgroundColor: "#008844" },
  },
];
export default function Home({ route, navigation }) {
  const [data, setData] = useState(initialData);
  const [dynamicColor, setDynamicColor] = useState(true);

  useEffect(() => console.log("Number of pomodoro : " + NUM_ITEMS), []);
  const [refreshing, setRefreshing] = useState(false);

  const handleDelete = (object: any) => {
    // Increment the hour to test things

    const newData = data.map(d =>
      d.id === object.id ? { ...d, name: typeof d.name + "s hihi" } : d
    );
    setData(newData);
  };

  //* HERE'S THE RETURN
  return (
    <Screen>
      <View style={styles.headerContainer}>
        <AppButton
          iconName="menu"
          onPress={() => console.log("Menu pressed")}
          iconColor={colors.white}
        />
        <TouchableOpacity
          style={styles.dateContainer}
          onPress={() => console.log(today)}
        >
          <AppText style={styles.dateText}>{date}</AppText>
        </TouchableOpacity>
        <AppButton
          iconName="dots-vertical"
          onPress={() => console.log("Settings pressed")}
          iconColor={colors.white}
        />
      </View>
      <TouchableWithoutFeedback onPressIn={() => setDynamicColor(false)}>
        <View
          style={[
            styles.pomoftheDay,
            {
              backgroundColor: dynamicColor ? colors.primary : colors.dark,
            },
          ]}
        >
          <FlatList
            data={data}
            keyExtractor={item => item.id.toString()}
            numColumns={3}
            contentContainerStyle={{
              padding: 5,
              backgroundColor: dynamicColor ? colors.primary : colors.dark,
            }}
            columnWrapperStyle={{
              justifyContent: "space-between",
            }}
            renderItem={({ item }) => (
              <PomodoroHome
                item={item}
                onPress={() =>
                  navigation.navigate(routes.EDIT, {
                    message: "HI BROTHER",
                    item,
                    data,
                    setData,
                  })
                }
              />
            )}
            ItemSeparatorComponent={ListItemSeparator}
            ListFooterComponent={
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 80,
                  // backgroundColor: "white",
                  margin: 10,
                  justifyContent: "center",
                  alignItems: "center",
                }}
                onPress={() =>
                  navigation.navigate(routes.EDIT, {
                    addMode: true,
                    item: {
                      icon: { name: "apps", backgroundColor: "#00000010" },
                      id: -1,
                      name: "Choose",
                    },
                    data,
                    setData,
                  })
                }
              >
                <Icon
                  name="add-circle"
                  size={130}
                  // backgroundColor="#EE1133"
                  color={colors.green}
                  community={false}
                />
              </TouchableOpacity>
            }
            ListFooterComponentStyle={{
              alignItems: "center",
            }}
            refreshing={refreshing}
            onRefresh={() => {
              console.log("It's working");
              setData(otherData);
            }}
          />
        </View>
      </TouchableWithoutFeedback>
      <TouchableWithoutFeedback onPressIn={() => setDynamicColor(true)}>
        <View
          style={[
            styles.currentPom,
            {
              backgroundColor: dynamicColor ? colors.dark : colors.primary,
            },
          ]}
        >
          <PomodoroHomeDetails item={data[0]} />
        </View>
      </TouchableWithoutFeedback>
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    height: 70,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  dateContainer: {
    padding: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  dateText: { fontSize: 30, fontWeight: "bold", color: colors.white },
  pomoftheDay: {
    flex: 1,
    padding: 5,
    // height: "50%",
  },
  currentPom: {
    flex: 1,
    // height: "40%",
    // width: "100%",
    padding: 5,
    backgroundColor: colors.dark,
  },
});
