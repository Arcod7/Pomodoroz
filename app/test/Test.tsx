import React from "react";
import { View } from "react-native";
import VectorIcon from "../components/VectorIcon";
export default function Test2({}) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <VectorIcon type="AntDesign" name="save" size={50} />
    </View>
  );
}
