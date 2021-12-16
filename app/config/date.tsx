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

const today = new Date();
const date =
  weekday_fr[today.getDay()].substring(0, 3) +
  " " +
  today.getDate() +
  " " +
  month_fr[today.getMonth()].substring(0, 3);

// console.log(date);

export { today, date, addMinutes };
