import React from "react";
import ResetScreen from "./app/screens/ResetScreen";
import AppSplashScreen from "./app/screens/AppSplashScreen";
import Test from "./app/screens/Test";

const version = "3.6.0";

export default function App() {
  return <AppSplashScreen version={version} />;
  // return <Test />;
}
