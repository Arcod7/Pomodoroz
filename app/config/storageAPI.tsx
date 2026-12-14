import AsyncStorage from "@react-native-async-storage/async-storage";

async function setStorage(key: string, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

const readStorage = async (key: string) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch {}
};

export { readStorage, setStorage };
