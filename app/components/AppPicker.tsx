import React, { useContext, useEffect, useState } from "react";
import { TouchableNativeFeedback, View } from "react-native";
import colors from "../config/colors";
import { NothingToDoPomo } from "../config/data/data";
import { shadow } from "../config/utils";
import AppText from "./AppText";
import Icon from "./Icon";
import { PomodoroHome } from "./PomodoroItem";
import pSBC from "shade-blend-color";
import { ThemeContext } from "../../context-store/context";

export default function AppPicker({
  pomo,
  active = false,
  resetDay = false,
  onPress,
}) {
  const { theme } = useContext(ThemeContext);
  const [selectedItem, onSelectItem] = useState(pomo.pomoType);

  useEffect(() => {
    if (resetDay) {
      onSelectItem(NothingToDoPomo);
    }
  }, [resetDay]);

  useEffect(() => {
    if (selectedItem != pomo.pomoType) {
      onSelectItem(pomo.pomoType);
    }
  }, [pomo]);

  return (
    <View style={{ borderRadius: 10, overflow: "hidden" }}>
      <TouchableNativeFeedback onPress={() => onPress(pomo)}>
        <View
          style={[
            {
              alignItems: "center",
              borderRadius: 10,
              flexDirection: "row",
              padding: 8,
              backgroundColor:
                theme == "light"
                  ? pSBC(0.65, pomo.pomoType.backgroundColor)
                  : colors(theme).surface(8), // pSBC(-0.2, pomo.pomoType.backgroundColor),
              elevation: 8,
              borderWidth: active ? 3 : 0,
              borderColor: colors().primary,
            },
          ]}
        >
          <PomodoroHome
            iconName={selectedItem.iconName}
            iconColor={colors(theme).black}
            backgroundColor={selectedItem.backgroundColor}
          />
          <AppText
            style={{
              flex: 1,
              fontSize: 24,
              fontWeight: "bold",
              color:
                theme == "light"
                  ? colors().black
                  : selectedItem.backgroundColor, //colors(theme).onColor,
            }}
            adjustsFontSizeToFit
          >
            {selectedItem.title}
          </AppText>
          <Icon
            name="chevron-down"
            size={40}
            color={
              theme == "light"
                ? colors().darkGrey
                : selectedItem.backgroundColor
            }
          />
        </View>
      </TouchableNativeFeedback>
    </View>
  );
}
