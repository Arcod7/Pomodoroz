import React from "react";
import { Text, View } from "react-native";

function Select({ route }) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Select {route.params.message}</Text>
    </View>
  );
}

export default Select;
