import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { currentHour } from "../config/date";
import AppText from "./AppText";

export default function Hour({ color }: { color: string }) {
  const [currentHourHeader, setCurrentHourHeader] = useState(currentHour());
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHourHeader(currentHour());
    }, 1000);
    return () => clearInterval(interval); // This represents the unmount function, in which you need to clear your interval to prevent memory leaks.
  }, []);

  return (
    <View style={styles.container}>
      <AppText
        style={{
          fontWeight: "bold",
          fontSize: 28,
          color,
        }}
      >
        {currentHourHeader}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 10,
    marginHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
  },
});
