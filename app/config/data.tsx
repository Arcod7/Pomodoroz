// * TypeScript for Item
// const init = (NUM_ITEMS: number) => {
//     type Item = {
//       id: number;
//       name: string;
//       hour: string;
//       icon: { name: string; backgroundColor: string };
//     };

import AsyncStorage from "@react-native-async-storage/async-storage";
import colors from "./colors";
import iconNames from "./iconNames";

type pomoType = {
  id: number;
  icon: { name: string; backgroundColor: string };
  name: string;
};

type dataPomoTypes = [pomoType];

type dataPomos = [
  {
    dayTimeStamp: string;
    dailyPomos: [
      {
        id: number;
        hour: string;
        textedHour: string;
        tasks: [{ done: boolean; id: number; text: string }];
        pomoType: pomoType;
      }
    ];
  }
];

var dataPomoTypes = [
  {
    id: 0,
    icon: {
      backgroundColor: colors.grey,
      name: "timer-sand-empty",
    },
    name: "Nothing",
  },
  {
    id: 1,
    icon: { backgroundColor: colors.red, name: "dumbbell" },
    name: "Sport",
  },
  {
    id: 2,
    icon: { backgroundColor: colors.purple, name: "shower-head" },
    name: "Douche",
  },
  {
    id: 3,
    icon: { backgroundColor: colors.blue, name: "piano" },
    name: "Piano",
  },
  {
    id: 4,
    icon: { backgroundColor: colors.green, name: "cube-outline" },
    name: "Minecraft",
  },
  {
    id: 5,
    icon: {
      backgroundColor: colors.orange,
      name: "desktop-mac-dashboard",
    },
    name: "Programmation",
  },
  {
    id: 6,
    icon: { backgroundColor: colors.green, name: "cube-outline" },
    name: "Minecraft",
  },
  {
    id: 7,
    icon: { backgroundColor: colors.green, name: "cube-outline" },
    name: "Minecraft",
  },
  {
    id: 8,
    icon: { backgroundColor: colors.green, name: "cube-outline" },
    name: "Minecraft",
  },
  {
    id: 9,
    icon: { backgroundColor: colors.green, name: "cube-outline" },
    name: "Minecraft",
  },
  {
    id: 10,
    icon: { backgroundColor: colors.green, name: "cube-outline" },
    name: "Minecraft",
  },
  {
    id: 11,
    icon: { backgroundColor: colors.green, name: "cube-outline" },
    name: "Minecraft",
  },
];
dataPomoTypes = dataPomoTypes.slice(0, 6);

const CSVdataPomos = [
  {
    id: 0,
    hour: "0h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 1,
    hour: "0h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 2,
    hour: "1h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 3,
    hour: "1h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 4,
    hour: "2h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 5,
    hour: "2h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 6,
    hour: "3h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 7,
    hour: "3h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 8,
    hour: "4h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 9,
    hour: "4h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 10,
    hour: "5h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 11,
    hour: "5h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 12,
    hour: "6h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 13,
    hour: "6h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 14,
    hour: "7h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 15,
    hour: "7h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 16,
    hour: "8h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 17,
    hour: "8h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 18,
    hour: "9h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 19,
    hour: "9h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 20,
    hour: "10h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 21,
    hour: "10h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 22,
    hour: "11h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 23,
    hour: "11h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 24,
    hour: "12h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 25,
    hour: "12h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 26,
    hour: "13h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 27,
    hour: "13h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 28,
    hour: "14h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 29,
    hour: "14h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 30,
    hour: "15h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 31,
    hour: "15h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 32,
    hour: "16h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 33,
    hour: "16h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 34,
    hour: "17h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 35,
    hour: "17h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 36,
    hour: "18h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 37,
    hour: "18h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 38,
    hour: "19h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 39,
    hour: "19h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 40,
    hour: "20h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 41,
    hour: "20h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 42,
    hour: "21h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 43,
    hour: "21h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 44,
    hour: "22h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 45,
    hour: "22h30",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 46,
    hour: "23h",
    tasks: "",
    pomoTypeId: 0,
  },
  {
    id: 47,
    hour: "23h30",
    tasks: "",
    pomoTypeId: 0,
  },
];

const dataPomos = [
  {
    dayTimeStamp: "15/01/2022",
    dailyPomos: CSVdataPomos.map(item => ({
      id: item.id,
      hour: item.hour,
      textedHour: item.hour,
      active: false,
      tasks: [],
      doneTaskNumber: 0,
      pomoType: dataPomoTypes.find(i => i.id === item.pomoTypeId),
    })),
    // .slice(10, 30),
  },
];

// function testData(item) {
//   console.log(item);
// }

// const dataPomos = dataPomosBeforeSlice.slice(10, 30);
// console.log(dataPomos);
const dailyPomosStorageKey = "@dailyPomos";
const pomoTypesStorageKey = "@pomoTypes";
const hoursToRenderStorageKey = "@hoursToRender";
const iconStoredStorageKey = "@icons";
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
const createPomoDataIcons = new Array();
IconNames.forEach((content, id) =>
  createPomoDataIcons.push({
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
// console.log(createPomoDataIcons);
// createPomoDataIcons[0].selected = true;

const createPomoDataColors = [
  {
    id: 0,
    content: colors.red,
    selected: false,
  },
  {
    id: 1,
    content: colors.orange,
    selected: false,
  },
  {
    id: 2,
    content: colors.yellow,
    selected: false,
  },
  {
    id: 3,
    content: colors.cyan,
    selected: false,
  },
  {
    id: 4,
    content: colors.green,
    selected: false,
  },
  {
    id: 5,
    content: colors.blue,
    selected: false,
  },
  {
    id: 6,
    content: colors.purple,
    selected: false,
  },
  {
    id: 7,
    content: colors.pink,
    selected: false,
  },
  {
    id: 8,
    content: colors.brown,
    selected: false,
  },
];

const data = [
  {
    hour: "7h00",
    icon: {
      name: "desktop-mac-dashboard",
      backgroundColor: colors.orange,
    },
    id: 0,
    name: "Prog",
  },
  {
    hour: "7h30",
    icon: { name: "dumbbell", backgroundColor: colors.red },
    id: 1,
    name: "Sport",
    description: "SPPPOOOORRRTTT",
  },
  {
    hour: "8h00",
    icon: { name: "shower-head", backgroundColor: colors.purple },
    id: 2,
    name: "Douche",
  },
  {
    hour: "8h30",
    icon: { name: "piano", backgroundColor: colors.blue },
    id: 3,
    name: "Piano",
  },
  {
    hour: "9h00",
    icon: { name: "cube-outline", backgroundColor: colors.cyan },
    id: 4,
    name: "Minecraft",
  },
  {
    hour: "9h00",
    icon: { name: "cube-outline", backgroundColor: "rgb(0, 127, 255)" },
    id: 5,
    name: "Minecraft",
  },
  {
    hour: "9h00",
    icon: { name: "cube-outline", backgroundColor: "rgb(0, 127, 255)" },
    id: 6,
    name: "Minecraft",
  },
];

const otherData = [
  {
    id: 7,
    hour: "18h00",
    name: "I'M NEW HEREEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE ",
    icon: { name: "drag-horizontal-variant", backgroundColor: "#008844" },
  },
];

// AsyncStorage.removeItem(dailyPomosStorageKey);

const getActiveItem = data => data.filter(item => item.active)[0];

export {
  dataPomos,
  dataPomoTypes,
  createPomoDataIcons,
  createPomoDataColors,
  createPomoIconSelection,
  dailyPomosStorageKey,
  pomoTypesStorageKey,
  hoursToRenderStorageKey,
  iconStoredStorageKey,
  getActiveItem,
};
