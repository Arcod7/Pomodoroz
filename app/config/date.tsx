import moment from "moment";
import colors from "./colors";

const weekday_en = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const weekday_fr = [
  "Dimanche",
  "Lundi",
  "Mardi",
  "Mercredi",
  "Jeudi",
  "Vendredi",
  "Samedi",
];
const month_fr = [
  "Janvier",
  "Février",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Août",
  "Septembre",
  "Octobre",
  "Novembre",
  "Décembre",
];

function addMinutes(date, minutes) {
  return new Date(date.getTime() + minutes * 60000);
}

const now = () => {
  return new Date();
};
const today = now();
const date =
  weekday_fr[today.getDay()].substring(0, 3) +
  " " +
  today.getDate() +
  " " +
  month_fr[today.getMonth()].substring(0, 3);

function roundTo30(min = 30) {
  // console.log(min);
  if (min < 30) {
    return "00";
  } else {
    return "30";
  }
}
const currentHour = () =>
  now().getHours() +
  "h" +
  (now().getMinutes().toString().length == 1
    ? "0" + now().getMinutes()
    : now().getMinutes());

const compareDate = () => moment(now()).add(5, "m").toDate();
const currentCompareHour = () =>
  // var newDateObj = moment(oldDateObj).add(30, "m").toDate();
  compareDate().getHours() + "h" + roundTo30(compareDate().getMinutes());
// console.log(date);
// console.log("currentHour :", currentHour());
const renderLeftHour = hour =>
  hour.length == 4 || hour.length == 5 ? hour : hour + "00";

const renderRightHour = hour =>
  hour.length == 2
    ? hour.slice(0, 2) + 25
    : hour.length == 3
    ? hour.slice(0, 3) + 25
    : hour.length == 4
    ? hour.slice(0, 2) + 55
    : hour.slice(0, 3) + 55;

const isItTheCurrentPomo = hour => {
  return renderLeftHour(hour) == currentCompareHour();
};

function getWidthFromHours(pomoHour: string) {
  // console.log("getWidthUpdate", pomoHour, currentHour());
  let minutes = parseInt(currentHour().slice(-2));
  if (parseInt(pomoHour.slice(-2)) != 0) {
    minutes -= 30;
  }
  const width = (minutes / 25) * 100;
  // console.log(width);
  const newBarColor = width > 100 || width < 0 ? colors.green : colors.primary;
  const newBarWidth = width == 0 ? "1%" : width > 100 ? "100%" : width + "%";
  return { newBarWidth, newBarColor };
}
export {
  today,
  now,
  date,
  currentHour,
  currentCompareHour,
  addMinutes,
  renderLeftHour,
  renderRightHour,
  getWidthFromHours,
  isItTheCurrentPomo,
};
