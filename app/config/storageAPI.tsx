import AsyncStorage from "@react-native-async-storage/async-storage";
import { dailyPomosStorageKey } from "./data/data";

async function setStorage(key: string, value) {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (e) {
    console.log("error:", e);
  }
}

const readStorage = async (key: string) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    if (jsonValue != null) {
      return JSON.parse(jsonValue);
    } else {
      console.log("No data found");
      return [];
    }
  } catch (e) {
    console.log("error :", e);
  }
};

export { readStorage, setStorage };
