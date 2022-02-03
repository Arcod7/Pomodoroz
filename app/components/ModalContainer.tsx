import React from "react";
import { View } from "react-native";
import colors from "../config/colors";
import AppText from "./AppText";
import CloseButton from "./CloseButton";
import Screen from "./Screen";

function ModalContainer({ children, title, onClosePress }) {
  return (
    <Screen>
      <View
        style={{ flex: 1, backgroundColor: colors.white, borderRadius: 10 }}
      >
        <View
          style={{
            width: "100%",
            height: 55,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <AppText
            style={{
              color: colors.secondary,
              fontWeight: "bold",
              fontSize: 20,
              marginLeft: 15,
            }}
          >
            {title}
          </AppText>
          <CloseButton onPress={onClosePress} />
        </View>
        {children}
      </View>
    </Screen>
  );
}

export default ModalContainer;
