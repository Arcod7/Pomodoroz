import React from "react";
import { FlatList, View } from "react-native";
import AppTask from "./AppTask";
import { pomoType } from "../config/data/data";

function TaskList({
  data,
  pomoType,
  doneList = false,
  tasksRefreshing,
  modifyAPomoStorage,
  onChangeText,
} : {
  data: any;
  pomoType: pomoType;
  doneList?: boolean;
  tasksRefreshing: boolean;
  modifyAPomoStorage: (pomoType: any) => void;
  onChangeText: () => void;
}) {
  return (
    <FlatList
      data={data}
      keyExtractor={item => item.id}
      refreshing={tasksRefreshing}
      renderItem={({ item }) => {
        return (
          <>
            {(doneList ? item.done : !item.done) && (
              <AppTask
                done={item.done}
                color={pomoType.backgroundColor}
                text={item.text}
                id={item.id}
                handleButton={() => {
                  item.done = !item.done;
                  modifyAPomoStorage(pomoType);
                }}
                handleDelete={() => {
                  pomoType.tasks = pomoType.tasks.filter(
                    task => task.id != item.id
                  );
                  modifyAPomoStorage(pomoType);
                }}
                onChangeText={text => {
                  item.text = text;
                  onChangeText();
                }}
              />
            )}
          </>
        );
      }}
      ListFooterComponent={() => <View style={{ width: "100%", height: 15 }} />}
    />
  );
}

export default TaskList;
