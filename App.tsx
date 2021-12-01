import React from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import colors from "./app/config/colors";
import { StatusBar } from "expo-status-bar";

import Home from "./app/screens/Home";
import PomodoroEdit from "./app/screens/PomodoroEdit";
import Container from "./app/components/Container";

export default function App() {
  return (
    <Container>
      {/* <Home NUM_ITEMS={5} /> */}
      <PomodoroEdit />

      <StatusBar style="auto" />
    </Container>
  );
}

const styles = StyleSheet.create({});
