import React from "react";
import ResetScreen from "./app/screens/ResetScreen";
import AppSplashScreen from "./app/screens/AppSplashScreen";

const version = "3.6.0";

export default function App() {
  return <AppSplashScreen version={version} />;
}
