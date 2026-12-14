import React from "react";
import AppSplashScreen from "./app/screens/AppSplashScreen";
import { ThemeProvider } from "./context-store/context";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const version = "6.1.3";

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
    <SafeAreaProvider>
    <ThemeProvider>
      <AppSplashScreen version={version} />
    </ThemeProvider>
    </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
