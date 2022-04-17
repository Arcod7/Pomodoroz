// * TypeScript for Item

import colors from "../colors";
import { isItTheCurrentPomo, today } from "../date";
import iconNames from "../iconNames";

type pomoType = {
  id: number;
  iconName: string;
  backgroundColor: string;
  title: string;
  tasks: [{ done: boolean; id: number; text: string }];
  doneTaskNumber: number;
};
type resetPomoTypes = [pomoType];
type resetDayDataPomos = [
  {
    id: number;
    hour: string;
    active: boolean;
    pomoTypeId: number;
  }
];
type resetDataPomos = [
  {
    dayTimeStamp: string;
    dailyPomos: resetDayDataPomos;
  }
];

const NothingToDoPomo: Object = {
  id: 0,
  title: "Nothing",
  iconName: "timer-sand-empty",
  backgroundColor: colors.grey,
  tasks: [],
  doneTaskNumber: 0,
};

// const initialExempleDataPomoTypes = [
//   {
//     name: "Sport",
//     icon: { backgroundColor: colors.red, name: "dumbbell" },
//   },
//   {
//     name: "Douche",
//     icon: { backgroundColor: colors.purple, name: "shower-head" },
//   },
//   {
//     name: "Piano",
//     icon: { backgroundColor: colors.blue, name: "piano" },
//   },
//   {
//     name: "Minecraft",
//     icon: { backgroundColor: colors.green, name: "cube-outline" },
//   },
//   {
//     name: "Programmation",
//     icon: {
//       backgroundColor: colors.orange,
//       name: "desktop-mac-dashboard",
//     },
//   },
//   {
//     name: "Minecraft",
//     icon: { backgroundColor: colors.green, name: "cube-outline" },
//   },
// ];

// const exempleDataPomoTypes = new Array(NothingToDoPomo);
// initialExempleDataPomoTypes
//   // .slice(0, 15)
//   .forEach((content, id) =>
//     exempleDataPomoTypes.push({
//       id: id + 1,
//       icon: content.icon,
//       title: content.title,
//       tasks: [],
//       doneTaskNumber: 0,
//     })
//   );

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

const IconNames = [
  "dumbbell",
  "shower-head",
  "piano",
  "cube-outline",
  "desktop-mac-dashboard",
  "microsoft-xbox-controller",
  "laptop-chromebook",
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
IconNames
  // .slice(0, 15)
  .forEach((content, id) =>
    resetIconsData.push({
      id,
      content,
      selected: false,
    })
  );

const createPomoIconSelection = new Array();
iconNames
  .sort((a, b) => 0.5 - Math.random())
  .forEach((content, id) =>
    createPomoIconSelection.push({
      id,
      content,
      selected: false,
    })
  );

const AvailableColors = [
  colors.red,
  colors.orange,
  colors.yellow,
  colors.cyan,
  colors.green,
  colors.blue,
  colors.purple,
  colors.pink,
  colors.brown,
];
const createPomoDataColors = new Array();
AvailableColors.forEach((content, id) =>
  createPomoDataColors.push({
    id,
    content,
    selected: false,
  })
);

const getActiveItem = data => data.filter(item => item.active)[0];

const getSyncDailyData = (dailyData, pomoTypes) =>
  dailyData.map(item => ({
    ...item,
    pomoType: pomoTypes.find(i => i.id == item.pomoTypeId)
      ? pomoTypes.find(i => i.id == item.pomoTypeId)
      : NothingToDoPomo,
  }));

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
};
