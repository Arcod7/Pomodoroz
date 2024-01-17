import React, { useState } from "react";
import { View, Button, Platform } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { addMinutes, today } from "../config/date";

export default function AppDatePicker({ setHour }) {
  const [date, setDate] = useState(today);
  const [mode, setMode] = useState("date");
  const [show, setShow] = useState(false);

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShow(Platform.OS === "ios");
    setDate(currentDate);

    setHour(
      currentDate.getHours() + "h" + currentDate.getMinutes()
      // +
      // " - " +
      // addMinutes(currentDate, 30).getHours() +
      // "h" +
      // addMinutes(currentDate, 30).getMinutes()
    );
  };

  const showMode = currentMode => {
    setShow(true);
    setMode(currentMode);
  };

  const showDatepicker = () => {
    showMode("date");
  };

  return (
    <View>
      {/* <View>
        <Button onPress={showDatepicker} title="Show date picker!" />
      </View> */}
      <View style={{ height: 100 }}>
        <Button onPress={() => showMode("time")} title="Show time picker!" />
      </View>
      {show && (
        <DateTimePicker
          testID="dateTimePicker"
          value={date}
          mode={mode}
          is24Hour={true}
          display="default"
          onChange={onChange}
          //   minuteInterval={5}
        />
      )}
    </View>
  );
}
