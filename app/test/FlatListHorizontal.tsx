import React from "react";
import { FlatList, Text, View } from "react-native";

const DATA = [
  { id: 0, text: "hello" },
  { id: 1, text: "hi" },
  { id: 2, text: "BONJOUR" },
  { id: 3, text: "holla" },
  { id: 4, text: "holla" },
  { id: 5, text: "holla" },
  { id: 6, text: "holla" },
  { id: 7, text: "holla" },
];

function FlatListHorizontal(props) {
  const item = DATA[2];
  const selectedItemIndex = DATA.findIndex(i => i.id === item.id);
  const width = 100;
  return (
    <View style={{ flex: 1, backgroundColor: "tomato" }}>
      <FlatList
        data={DATA}
        keyExtractor={item => item.id}
        horizontal
        pagingEnabled
        initialScrollIndex={selectedItemIndex}
        getItemLayout={(data, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => {
          return (
            <View
              style={{
                width: 00,
                margin: 50,
                backgroundColor: "blue",
              }}
            >
              <Text>{item.text}</Text>
            </View>
          );
        }}
      ></FlatList>
    </View>
  );
}

export default FlatListHorizontal;
