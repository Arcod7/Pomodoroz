import React, { useEffect, useState } from "react";
import { Button, FlatList, Text, View } from "react-native";

import ListItem from "../components/ListItem";
import ListItemSeparator from "../components/ListItemSeparator";
import Screen from "../components/Screen";
import routes from "../config/routes";

// const NUM_ITEMS = 10;

const init = (NUM_ITEMS: number) => {
  type Item = {
    id: number;
    hour: string;
    label: string;
    iconName: string;
  };

  const initialData: Item[] = [...Array(NUM_ITEMS)].map((d, index) => {
    const newIndex = index / 2 + 7;
    return {
      id: newIndex,
      hour:
        newIndex % 1 === 0
          ? "H " + String(newIndex)
          : "H " + String(Math.floor(newIndex)) + "•",
      label: "Test ",
      iconName: "drag-horizontal-variant",
    };
  });

  const otherData = [
    {
      id: 7,
      hour: "H 80•",
      label: "I'M NEW HEREEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE ",
      iconName: "drag-horizontal-variant",
    },
  ];
  return { initialData, otherData };
};

export default function Home({ route, navigation }) {
  console.log(route.params.NUM_ITEMS);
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

  return (
    <Screen>
      <FlatList
        data={data}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <ListItem item={item} onPress={() => handleDelete(item)} />
        )}
        ItemSeparatorComponent={ListItemSeparator}
        refreshing={refreshing}
        onRefresh={() => {
          console.log("It's working");
          setData(otherData);
        }}
      ></FlatList>
      <Button
        title="Edit"
        onPress={() =>
          navigation.navigate(routes.EDIT, {
            message: "HI BROTHER",
            title: "HI",
          })
        }
      />
      <Text>Open up App.tsx to start working on your app!</Text>
    </Screen>
  );
}
