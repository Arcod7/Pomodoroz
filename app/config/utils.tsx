import { useCallback, useEffect, useRef, useState } from "react";
import { Dimensions } from "react-native";
import colors from "./colors";

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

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

function useStateCallback(initialState) {
  const [state, setState] = useState(initialState);
  const cbRef = useRef(null); // init mutable ref container for callbacks

  const setStateCallback = useCallback((state, cb) => {
    cbRef.current = cb; // store current, passed callback in ref
    setState(state);
  }, []); // keep object reference stable, exactly like `useState`

  useEffect(() => {
    // cb.current is `null` on initial render,
    // so we only invoke callback on state *updates*
    if (cbRef.current) {
      cbRef.current(state);
      cbRef.current = null; // reset callback after execution
    }
  }, [state]);

  return [state, setStateCallback];
}

export {
  getColor,
  screenWidth,
  getNewId,
  deeplyClone,
  shadow,
  useStateCallback,
  getRandomInt,
};
