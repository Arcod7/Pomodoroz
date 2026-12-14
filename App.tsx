import React from "react";
import AppSplashScreen from "./app/screens/AppSplashScreen";
import { ThemeProvider } from "./context-store/context";
import { SafeAreaProvider } from "react-native-safe-area-context";

const version = "6.1.1";

export default function App() {
  return (
    <SafeAreaProvider>
    <ThemeProvider>
      <AppSplashScreen version={version} />
    </ThemeProvider>
    </SafeAreaProvider>
  );
}
