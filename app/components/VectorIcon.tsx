import React from "react";
import {
  AntDesign,
  Entypo,
  EvilIcons,
  Feather,
  FontAwesome,
  FontAwesome5,
  Fontisto,
  Foundation,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
  Octicons,
  SimpleLineIcons,
  Zocial,
} from "@expo/vector-icons";

const getIcon = (type: string) => {
  switch (type) {
    case "AntDesign":
      return AntDesign;
    case "Entypo":
      return Entypo;
    case "EvilIcons":
      return EvilIcons;
    case "Feather":
      return Feather;
    case "FontAwesome":
      return FontAwesome;
    case "FontAwesome5":
      return FontAwesome5;
    case "Fontisto":
      return Fontisto;
    case "Foundation":
      return Foundation;
    case "Ionicons":
      return Ionicons;
    case "MaterialCommunityIcons":
      return MaterialCommunityIcons;
    case "MaterialIcons":
      return MaterialIcons;
    case "Octicons":
      return Octicons;
    case "SimpleLineIcons":
      return SimpleLineIcons;
    case "Zocial":
      return Zocial;
    default:
      return MaterialCommunityIcons;
  }
};

const VectorIcon = ({ type = "", ...props }) => {
  const FontIcon = getIcon(type);
  return <FontIcon {...props} />;
};

export default VectorIcon;
