import React, { useState } from "react";
import { StyleSheet, FlatList, View, TouchableOpacity } from "react-native";
import AppButton from "../components/AppButton";
import AppText from "../components/AppText";
import Icon from "../components/Icon";

import PomodoroItem from "../components/PomodoroItem";
import Screen from "../components/Screen";
import colors from "../config/colors";
import date from "../config/date";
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
    hour: string;
    label: string;
    iconName: string;
    backgroundColor: string;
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

  const data = [
    {
      backgroundColor: "rgb(255, 128, 0)",
      hour: "7h00",
      iconName: "desktop-mac-dashboard",
      id: 0,
      label: "Prog",
    },
    {
      backgroundColor: "rgb(191, 64, 63)",
      hour: "7h30",
      iconName: "dumbbell",
      id: 1,
      label: "Sport",
    },
    {
      backgroundColor: "rgb(137, 60, 137)",
      hour: "8h00",
      iconName: "shower-head",
      id: 2,
      label: "Douche",
    },
    {
      backgroundColor: "rgb(63, 63, 191)",
      hour: "8h30",
      iconName: "piano",
      id: 3,
      label: "Piano",
    },
    {
      backgroundColor: "rgb(0, 127, 255)",
      hour: "9h00",
      iconName: "cube-outline",
      id: 4,
      label: "Minecraft",
    },
    {
      backgroundColor: "rgb(0, 127, 255)",
      hour: "9h00",
      iconName: "cube-outline",
      id: 5,
      label: "Minecraft",
    },
    {
      backgroundColor: "rgb(0, 127, 255)",
      hour: "9h00",
      iconName: "cube-outline",
      id: 6,
      label: "Minecraft",
    },
  ];

  const initialData = data.slice(0, NUM_ITEMS);

  const otherData = [
    {
      id: 7,
      hour: "18h00",
      label: "I'M NEW HEREEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE ",
      iconName: "drag-horizontal-variant",
      backgroundColor: "#008844",
    },
  ];
  return { initialData, otherData };
};

export default function Home({ route, navigation }) {
  console.log("Number of pomodoro : " + route.params.NUM_ITEMS);
  const { initialData, otherData } = init(route.params.NUM_ITEMS);

  //   useEffect(yup(), []);

  const [data, setData] = useState(initialData);
  const [refreshing, setRefreshing] = useState(false);

  const handleDelete = (object: any) => {
    // Increment the hour to test things

    const newData = data.map(d =>
      d.id === object.id ? { ...d, label: typeof d.label + "s hihi" } : d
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
        />
        <TouchableOpacity style={styles.dateContainer}>
          <AppText style={styles.dateText}>{date}</AppText>
        </TouchableOpacity>
        <AppButton
          iconName="wheelchair-accessibility"
          onPress={() => console.log("Settings pressed")}
        />
      </View>
      <View style={styles.pomoftheDay}>
        <FlatList
          data={data}
          keyExtractor={item => item.id.toString()}
          numColumns={3}
          contentContainerStyle={{
            padding: 5,
          }}
          columnWrapperStyle={{
            justifyContent: "space-between",
          }}
          renderItem={({ item }) => (
            <PomodoroItem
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
                  item: {
                    backgroundColor: "#00000010",
                    iconName: "apps",
                    id: -1,
                    label: "Choose",
                  },
                  data,
                  setData,
                })
              }
            >
              <Icon
                name="plus"
                size={70}
                backgroundColor="red"
                color={colors.lightGrey}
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
        ></FlatList>
      </View>
      <View style={styles.currentPom}></View>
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
  dateText: { fontSize: 30, fontWeight: "bold" },
  pomoftheDay: {
    flex: 1,
    padding: 5,
    backgroundColor: "tomato",
  },
  currentPom: {
    flex: 1,
    // height: "40%",
    // width: "100%",
    padding: 5,
    backgroundColor: "dodgerblue",
  },
});
