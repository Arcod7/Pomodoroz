import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import Container from "../components/Screen";
import colors from "../config/colors";
import routes from "../config/routes";

export default function PomodoroEdit({ navigation, route }) {
  return (
    <View style={styles.background}>
      <View style={styles.time}>
        <Text style={{ fontFamily: "Roboto", fontSize: 30, color: "#000000" }}>
          8 AM
        </Text>
      </View>
      <View style={styles.cardContent}>
        <Text>Details Screen {route.params.message}</Text>
        <Button
          title="Select a Pomodoro"
          onPress={() =>
            navigation.navigate(routes.SELECT, {
              message: "HI AGAIN BROTHER",
            })
          }
        />
        <View style={styles.header}></View>
        <View style={styles.description}></View>
        <View style={styles.tasks}></View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: colors.light,
    margin: 10,
    borderRadius: 44 / 2,

    // padding: 10,
    // alignContent: "center",
  },
  time: {
    justifyContent: "center",
    alignItems: "center",
    // flex: 1,
    height: 100,
    width: "auto",
    // margin: 20,
    backgroundColor: "#019684",
    borderWidth: 10,
  },
  cardContent: {
    flex: 1,
    padding: 10,
  },
  header: {
    flex: 1,
    backgroundColor: "#005064",
    // height: "100%",
    // width: "100%",
  },
  description: {
    flex: 1,
    backgroundColor: "#445662",
  },
  tasks: {
    flex: 1,
    backgroundColor: "#141299",
  },
});
