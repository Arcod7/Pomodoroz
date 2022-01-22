import { Dimensions } from "react-native";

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
export { getColor, screenWidth, getNewId, deeplyClone };
