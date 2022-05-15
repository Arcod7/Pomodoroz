import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { ProgressBar } from "react-native-paper";
import { screenWidth } from "../config/utils";

const getDayProgressionBarWidth = (hour: string) =>
  (0.5 + (parseInt(hour.slice(0, 2)) + (hour.slice(-2) == "30" ? 0.5 : 0))) /
  24;
export default function DayProgressionBar({
  hour = "",
  color,
  visible,
}: {
  hour: string;
  color: string;
  visible: boolean;
}) {
  const [barWidth, setBarWidth] = useState(0);
  useEffect(() => {
    setBarWidth(getDayProgressionBarWidth(hour));
  }, [hour]);
  return (
    <View style={{ width: screenWidth, position: "absolute", top: 0 }}>
      <ProgressBar
        progress={barWidth}
        color={color}
        style={{ height: 4 }}
        visible={visible}
      />
    </View>
  );
}
