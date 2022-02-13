//! VOIR "CODE" DANS INTERNET CAR YA UN TRUC BIEN
import React from "react";
import {
  Feather,
  Ionicons,
  Fontisto,
  SimpleLineIcons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";

import EvilIcon from "react-native-vector-icons/EvilIcons";
import FAIcon from "react-native-vector-icons/FontAwesome";
import AntDesign from "react-native-vector-icons/AntDesign";
import OcticonIcon from "react-native-vector-icons/Octicons";
import FAIcon5 from "react-native-vector-icons/FontAwesome5";
import FoundationIcon from "react-native-vector-icons/Foundation";
import MaterialIcon from "react-native-vector-icons/MaterialIcons";

const getIcon = type => {
  switch (type) {
    case "fontisto":
      return Fontisto;
    case "material":
      return MaterialIcon;
    case "evil":
      return EvilIcon;
    case "feather":
      return Feather;
    case "ant":
      return AntDesign;
    case "simpleLine":
      return SimpleLineIcon;
    case "zocial":
      return ZocialIcon;
    case "simpleLine":
      return SimpleLineIcon;
    case "foundation":
      return FoundationIcon;
    case "fa5":
      return FAIcon5;
    case "fa":
      return FAIcon;
    case "ionicon":
      return Ionicon;
    case "materialCommunity":
      return MaterialCommunityIcon;
    case "entypo":
      return EntypoIcon;
    case "octicon":
      return OcticonIcon;
    default:
      return FAIcon;
  }
};

const VectorIcon = ({ type = "", ...props }) => {
  const FontIcon = getIcon(type);

  return <FontIcon {...props} />;
};

export default VectorIcon;
