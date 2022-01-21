import React, { useEffect, useState } from "react";
import MultiSlider from "@ptomasroos/react-native-multi-slider";
import { StyleSheet, Platform, View, Text } from "react-native";
import colors from "../config/colors";
import { Button } from "react-native-paper";

function Slider({
  selectedHours,
  onSelectedHours,
  setHoursPickerVisible,
  //   interval = [0, 100],
}) {
  const [multiSliderValue, setMultiSliderValue] = useState(selectedHours);
  return (
    <View style={styles.ViewContainer}>
      <View style={styles.SliderWrapper}>
        <View style={styles.LabelWrapper}>
          <Text style={styles.LabelText}>{multiSliderValue[0]}h </Text>
          <Text style={styles.LabelText}>{multiSliderValue[1]}h</Text>
        </View>
        <MultiSlider
          markerStyle={{
            ...Platform.select({
              ios: {
                height: 30,
                width: 30,
                shadowColor: "#000000",
                shadowOffset: {
                  width: 0,
                  height: 3,
                },
                shadowRadius: 1,
                shadowOpacity: 0.1,
              },
              android: {
                height: 20,
                width: 20,
                borderRadius: 50,
                backgroundColor: colors.secondary,
              },
            }),
          }}
          pressedMarkerStyle={{
            ...Platform.select({
              android: {
                height: 30,
                width: 30,
                borderRadius: 20,
                backgroundColor: colors.secondary,
              },
            }),
          }}
          selectedStyle={{
            backgroundColor: colors.secondaryLight,
          }}
          trackStyle={{
            backgroundColor: colors.softGrey,
          }}
          touchDimensions={{
            height: 80,
            width: 80,
            borderRadius: 20,
            slipDisplacement: 1000,
          }}
          values={[multiSliderValue[0], multiSliderValue[1]]}
          sliderLength={280}
          onValuesChange={values => setMultiSliderValue(values)}
          min={0}
          max={24}
          allowOverlap={false}
          minMarkerOverlapDistance={10}
        />
      </View>
      <Button
        color={colors.secondary}
        // disabled={!!!text}
        style={{ width: "50%", alignSelf: "center" }}
        onPress={() => {
          onSelectedHours(multiSliderValue);
          setHoursPickerVisible(false);
        }}
      >
        Modifier
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  ViewContainer: { alignSelf: "center", justifyContent: "center" },
  SliderWrapper: {
    margin: 30,
    // width: 280,
    // height: 300,
    justifyContent: "center",
  },
  LabelWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
  },
  LabelText: { fontSize: 20 },
});

export default Slider;
