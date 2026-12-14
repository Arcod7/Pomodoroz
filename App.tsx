import React from "react";
import ResetScreen from "./app/screens/ResetScreen";
import AppSplashScreen from "./app/screens/AppSplashScreen";
import Test from "./app/test/Test";
import { ThemeProvider } from "./context-store/context";
import { SafeAreaProvider } from "react-native-safe-area-context";

const version = "6.1.1";

// Enclose all of the other components with Provider providing the store
export default function App() {
  return (
    <SafeAreaProvider>
    <ThemeProvider>
      {/* <Test /> */}
      <AppSplashScreen version={version} />
      {/* <ResetScreen /> */}
    </ThemeProvider>
    </SafeAreaProvider>
  );
}
