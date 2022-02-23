import moment from "moment";
import React, { useEffect } from "react";
import { View } from "react-native";
import AppText from "../components/AppText";

function Moment(props) {
  useEffect(() => {
    console.log(moment().format("LT"));
  }, [moment().format("LT")]);
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "dodgerblue",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <AppText>{moment().format("LT")}</AppText>
    </View>
  );
}

export default Moment;
