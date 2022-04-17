import React, { useState } from "react";
import { View } from "react-native";
import AppTextButton from "../components/AppTextButton";
import ExportImportModal from "./ExportImportModal";

export default function Test() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 20,
      }}
    >
      <AppTextButton onPress={() => setModalVisible(true)}>
        Show Modal
      </AppTextButton>
      <ExportImportModal
        modalVisible={modalVisible}
        closeModal={() => setModalVisible(false)}
      />
    </View>
  );
}
