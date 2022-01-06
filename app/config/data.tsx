// * TypeScript for Item
// const init = (NUM_ITEMS: number) => {
//     type Item = {
//       id: number;
//       name: string;
//       hour: string;
//       icon: { name: string; backgroundColor: string };
//     };

//     return;
//   };

const NUM_ITEMS = 5;

const data = [
  {
    hour: "7h00",
    icon: {
      name: "desktop-mac-dashboard",
      backgroundColor: "rgb(255, 128, 0)",
    },
    id: 0,
    name: "Prog",
  },
  {
    hour: "7h30",
    icon: { name: "dumbbell", backgroundColor: "rgb(191, 64, 63)" },
    id: 1,
    name: "Sport",
    description: "SPPPOOOORRRTTT",
  },
  {
    hour: "8h00",
    icon: { name: "shower-head", backgroundColor: "rgb(137, 60, 137)" },
    id: 2,
    name: "Douche",
  },
  {
    hour: "8h30",
    icon: { name: "piano", backgroundColor: "rgb(63, 63, 191)" },
    id: 3,
    name: "Piano",
  },
  {
    hour: "9h00",
    icon: { name: "cube-outline", backgroundColor: "rgb(0, 127, 255)" },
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

const initialData = data.slice(0, NUM_ITEMS);

const otherData = [
  {
    id: 7,
    hour: "18h00",
    name: "I'M NEW HEREEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE ",
    icon: { name: "drag-horizontal-variant", backgroundColor: "#008844" },
  },
];
export { initialData, otherData };
