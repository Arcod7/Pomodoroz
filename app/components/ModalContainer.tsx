import React, { useContext } from "react";
import { View } from "react-native";
import { ThemeContext } from "../../context-store/context";
import colors from "../config/colors";
import AppButton from "./AppButton";
import AppText from "./AppText";
import DoneButton from "./DoneButton";
import Screen from "./Screen";

const CloseButton = ({
  onPress,
  color,
}: {
  onPress: () => void;
  color: string;
}) => {
  return (
    <AppButton
      iconName="keyboard-backspace"
      iconSize={50}
      iconColor={color}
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
  doneButtonSecondary = false,
  doneButtonDisabled = false,
}: {
  children: any;
  title: string;
  onClosePress: () => void;
  doneButtonName: string;
  onDonePress: () => void;
  doneButtonSecondary: boolean;
  doneButtonDisabled: boolean;
}) {
  const { theme } = useContext(ThemeContext);
  return (
    <Screen onLayout={() => null}>
      <View
        style={{
          flex: 1,
          backgroundColor: colors(theme).surface(10),
          elevation: 10,
        }}
      >
        <View
          style={{
            width: "100%",
            // height: 55,
            marginTop: 3,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <CloseButton onPress={onClosePress} color={colors(theme).onSurface} />
          <AppText
            style={{
              color: colors(theme).onSurface,
              fontWeight: "bold",
              fontSize: 20,
              marginLeft: 5,
            }}
          >
            {title}
          </AppText>
          {!!doneButtonName && (
            <DoneButton
              onPress={onDonePress}
              title={doneButtonName}
              color={
                doneButtonSecondary
                  ? colors(theme).secondary
                  : colors(theme).primary
              }
              textColor={
                doneButtonSecondary
                  ? colors(theme).onSecondary
                  : colors(theme).onPrimary
              }
              disabled={doneButtonDisabled}
            />
          )}
        </View>
        {children}
      </View>
    </Screen>
  );
}
