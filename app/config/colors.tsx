// https://colors.artyclick.com/color-shades-finder/
import pSBC from "shade-blend-color";

const lightFromElevation = (elevation: number) => {
  switch (elevation) {
    case 0:
      return 0;
    case 1:
      return 0.05;
    case 2:
      return 0.07;
    case 3:
      return 0.08;
    case 4:
      return 0.09;
    case 6:
      return 0.11;
    case 8:
      return 0.12;
    case 12:
      return 0.14;
    case 16:
      return 0.15;
    case 24:
      return 0.16;
  }
};

const black = "#000000";
const white = "#FFFFFF";
const whiteVariant = "#FFFCF5";
const transp = "#00000000";
// ? variant, more Tomato like
// #3E4E10
// #6B7E34
// #F9BF58
// #FACE82
// #FAE9CD

const darkTheme = {
  black,
  white,
  transp,

  primary: "#F0BF52",
  onPrimary: black,
  secondary: "#33A19B", // "#08A399",
  onSecondary: white,
  secondaryLight: "#60ece3",
  onSecondaryLight: black,

  background: "#121212",
  onBackground: white,
  surface: (elevation: number = 0) =>
    pSBC(lightFromElevation(elevation), "#121212"),
  onSurface: white,
  onSurfaceHighEmphasis: white + "DE",
  onSurfaceMediumEmphasis: white + "99",
  onSurfaceDisabled: white + "61",
  onSurfaceLight: white + "29",
  error: "#FB806A",
  onError: white,
  onColor: black,

  darkerGrey: "#101010",
  darkGrey: "#323232",
  grey: "#959595",
  softGrey: "#D9D9D9",
  lightGrey: "#f8f4f4",
  whiteTransp: "#FFFFFF38",

  brown: "#C2793F",
  red: "#E2494D",
  orange: "#FD9644",
  yellow: "#f5d45a",
  cyan: "#21D19A",
  green: "#20BF6B",
  blue: "#2D98DA",
  lightBlue: "#799CDE",
  purple: "#8854D0",
  pink: "#FC5C93",
};
const lightTheme = {
  white,
  black,
  transp,

  primary: "#FFB555",
  onPrimary: black,
  secondary: "#08B575", //"#068255"
  onSecondary: white,
  secondaryLight: "#B2E1B0",
  onSecondaryLight: black,
  background: "#EFEFEF",
  onBackground: black,
  surface: () => "#FAFAFA",
  onSurface: black,
  onSurfaceHighEmphasis: black + "DE",
  onSurfaceMediumEmphasis: black + "99",
  onSurfaceDisabled: black + "61",
  onSurfaceLight: black + "29",
  error: "#FF6347",
  onError: white,
  onColor: black,

  darkerGrey: "#101010",
  darkGrey: "#323232",
  grey: "#959595",
  softGrey: "#D9D9D9",
  lightGrey: "#f8f4f4",

  brown: "#C2793F",
  red: "#E2494D",
  orange: "#FD9644",
  yellow: "#f5d45a",
  cyan: "#21D19A",
  green: "#20BF6B",
  blue: "#2D98DA",
  lightBlue: "#799CDE",
  purple: "#8854D0",
  pink: "#FC5C93",
};
const colors = (theme = "light") => {
  if (theme == "light") {
    return lightTheme;
  } else if (theme == "dark") {
    return darkTheme;
  } else {
    console.log("unknown theme");
    return lightTheme;
  }
};

export default colors;

// #FFA351
// #3344BB
// #A486C9

// secondaryDark: "#004221",

// secondary: "#0FB9B1",
// primaryLight: "#fff182",
// primaryDark: "#ba8f20",
// primarySoft: "#fdf7ca",
// primaryReallySoft: "#fefcea",
// secondary: "#5284f0",
// secondary: "#6488EA" // ?soft blue
// secondary: "#13BBAF" // ?topaz
// secondaryDark: "#008882",
// secondarySoft: "#aae0dd",
// secondaryReallySoft: "#ddf3f2",
// tertiary: "#f06f52",

// #EE3D41 "rgb(191, 64, 63)"
// "rgb(255, 128, 0)"
// #7CE5C4 #4DECBA
// "rgb(63, 63, 191)" "rgb(0, 127, 255)"
// "rgb(137, 60, 137)"
