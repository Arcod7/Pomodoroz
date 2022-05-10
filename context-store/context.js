// import createContext and useState
import React, { createContext, useEffect, useState } from "react";
import { useColorScheme } from "react-native";
import SK from "../app/config/data/storageKeys";
import { readStorage } from "../app/config/storageAPI";

// Initiate context
const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  // Manage theme state
  const [theme, setTheme] = useState(useColorScheme());
  useEffect(
    () =>
      readStorage(SK.theme).then(theme => {
        if (theme.length > 0) {
          setTheme(theme);
        }
      }),
    []
  );
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export { ThemeContext, ThemeProvider };
