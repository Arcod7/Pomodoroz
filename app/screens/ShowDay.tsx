import React, { useState } from "react";
import {
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Icon from "../components/Icon";
import { PomodoroHome } from "../components/PomodoroItem";
import colors from "../config/colors";
import routes from "../config/routes";
import { initialData, otherData } from "../config/data";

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

export default function ShowDay({ route, navigation }) {
  const [data, setData] = useState(initialData);
  const [dynamicColor, setDynamicColor] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const handleDelete = (object: any) => {
    // Increment the hour to test things

    const newData = data.map(d =>
      d.id === object.id ? { ...d, name: typeof d.name + "s hihi" } : d
    );
    setData(newData);
  };

  return (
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
  );
}

const styles = StyleSheet.create({
  pomoftheDay: {
    flex: 1,
    padding: 5,
    // height: "50%",
  },
});
