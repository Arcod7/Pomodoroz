// * TypeScript for Item

import colors from "../colors";
import { isItTheCurrentPomo, today } from "../date";
import arrayIconNames from "../iconNames";

type pomoType = {
  id: number;
  iconName: string;
  backgroundColor: string;
  title: string;
  tasks: [{ done: boolean; id: number; text: string }];
  doneTaskNumber: number;
};
type resetPomoTypes = [pomoType];
type singlePomoData = {
  id: number;
  hour: string;
  active: boolean;
  pomoType: pomoType;
  pomoTypeId: number;
};

type dayDataPomos = [singlePomoData];
type resetDataPomos = [
  {
    dayTimeStamp: string;
    dailyPomos: dayDataPomos;
  }
];

export type { pomoType, dayDataPomos };
const NothingToDoPomo: Object = {
  id: 0,
  title: "", //"Nothing",
  iconName: "timer-sand-empty",
  backgroundColor: colors().grey,
  tasks: [],
  doneTaskNumber: 0,
};

const resetPomoTypes = new Array(NothingToDoPomo);

const resetDayDataPomos = new Array();
for (var i = 0; i < 48; i++) {
  let text = Math.floor(i / 2) + "h";
  let hour = i % 2 == 0 ? text : text + "30";
  resetDayDataPomos.push({
    id: i,
    hour,
    active: isItTheCurrentPomo(hour) ? true : false,
    pomoTypeId: 0,
    pomoType: NothingToDoPomo,
  });
}

const resetDataPomos = [
  {
    dayTimeStamp: today,
    dailyPomos: resetDayDataPomos,
  },
];

const defaultIconNames = [
  "dumbbell",
  "silverware-fork-knife",
  "car-side",
  "shower-head",
  "piano",
  "cube-outline",
  "desktop-mac-dashboard",
  "microsoft-xbox-controller",
  "laptop",
  "notebook-outline",
  "book-open-variant",
  "nature-people",
  "bike",
  "shopping-outline",
  "arm-flex-outline",
  "baby-face-outline",
  "badminton",
  "bag-checked",
  "balloon",
  "basketball",
  "bank-outline",
  "bed-outline",
  "bitcoin",
  "broom",
  "bowling",
  "camera-outline",
  "car",
  "cart-outline",
  "creation",
  "trash-can-outline",
  "dog-side",
  "doctor",
  "meditation",
  "flag-outline",
];
const resetIconsData = new Array();
defaultIconNames
  // .slice(0, 15)
  .forEach((content, id) =>
    resetIconsData.push({
      id,
      content,
      selected: false,
    })
  );

const createPomoIconSelection = new Array();
// var iconId = 0;
arrayIconNames[0].icons
  .sort((a, b) => 0.5 - Math.random())
  .forEach((content, id) => {
    // console.log("iconId", iconId);
    // iconId += 1;
    createPomoIconSelection.push({
      id,
      content,
      selected: false,
    });
  });

const AvailableColors = [
  colors().red,
  colors().orange,
  colors().yellow,
  colors().cyan,
  colors().green,
  colors().blue,
  colors().purple,
  colors().pink,
  colors().brown,
];
const createPomoDataColors = new Array();
AvailableColors.forEach((content, id) =>
  createPomoDataColors.push({
    id,
    content,
    selected: false,
  })
);

const getActiveItem = (data) => data.filter((item) => item.active)[0];

const getSyncDailyData = (dailyData, pomoTypes) =>
  dailyData.map((item) => ({
    ...item,
    pomoType: pomoTypes.find((i) => i.id == item.pomoTypeId)
      ? pomoTypes.find((i) => i.id == item.pomoTypeId)
      : NothingToDoPomo,
  }));

const paypalUrl = "https://www.paypal.me/antoineESMAN/";

export {
  // exempleDataPomoTypes,
  resetPomoTypes,
  resetDayDataPomos,
  resetDataPomos,
  resetIconsData,
  createPomoDataColors,
  createPomoIconSelection,
  getActiveItem,
  getSyncDailyData,
  NothingToDoPomo,
  singlePomoData,
  paypalUrl,
};
