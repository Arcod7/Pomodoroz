import React from "react";
import { View } from "react-native";
import colors from "../config/colors";
import AppButton from "./AppButton";
import AppText from "./AppText";
import DoneButton from "./DoneButton";
import Screen from "./Screen";

const CloseButton = ({ onPress }) => {
  return (
    <AppButton
      iconName="keyboard-backspace"
      iconSize={50}
      iconColor={colors().black}
      onPress={onPress}
      activeOpacity={0.7}
    />
    // <AppButton
    //   iconName="close"
    //   iconSize={65}
    //   iconColor={colors().primary}
    //   nativeFeedback
    //   onPress={onPress}
    // />
  );
};

export default function ModalContainer({
  children,
  title,
  onClosePress,
  doneButtonName = "",
  onDonePress = () => null,
}: {
  children: any;
  title: string;
  onClosePress: () => void;
  doneButtonName: string;
  onDonePress: () => void;
}) {
  return (
    <Screen>
      <View style={{ flex: 1, backgroundColor: colors().white }}>
        <View
          style={{
            width: "100%",
            height: 55,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <CloseButton onPress={onClosePress} />
          <AppText
            style={{
              color: colors().black,
              fontWeight: "bold",
              fontSize: 20,
              marginLeft: 5,
            }}
          >
            {title}
          </AppText>
          {!!doneButtonName && (
            <DoneButton onPress={onDonePress} title={doneButtonName} />
          )}
        </View>
        {children}
      </View>
    </Screen>
  );
}
