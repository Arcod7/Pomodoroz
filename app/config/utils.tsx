import { Dimensions } from "react-native";
import colors from "./colors";

function getColor(i: number, NUM_ITEMS: number) {
  const multiplier = 255 / (NUM_ITEMS - 1);
  const colorVal = i * multiplier;
  return `rgb(${255 - colorVal}, ${Math.abs(128 - colorVal)}, ${colorVal} )`;
}
function getNewId(list) {
  if (list.length == 0) {
    return 0;
  } else {
    return list[list.length - 1].id + 1;
  }
}

const screenWidth = Dimensions.get("window").width;

function deeplyClone(array) {
  return JSON.parse(JSON.stringify(array));
}

const shadow = {
  shadowColor: colors.black,
  shadowOffset: {
    width: 0,
    height: 4,
  },
  shadowOpacity: 0.32,
  shadowRadius: 5.46,

  elevation: 9,
};
export { getColor, screenWidth, getNewId, deeplyClone, shadow };
