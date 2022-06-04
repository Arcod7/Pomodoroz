import moment from "moment";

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
  compareDate().getHours() + "h" + roundTo30(compareDate().getMinutes());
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

export {
  today,
  now,
  date,
  currentHour,
  currentCompareHour,
  addMinutes,
  renderLeftHour,
  renderRightHour,
  isItTheCurrentPomo,
};
