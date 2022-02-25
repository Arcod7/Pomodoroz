import React, { useEffect, useRef } from "react";
import { StyleSheet, FlatList, TouchableOpacity, View } from "react-native";
import { PomodoroDrawer } from "../components/PomodoroItem";
import colors from "../config/colors";
import AppText from "../components/AppText";
import { date, today } from "../config/date";
import AppButton from "../components/AppButton";

const listItemSeparatorHeight = 10;
const pomoWidth = 105;
const pomoHeight = pomoWidth;

function ListItemSeparator() {
  return (
    <View
      style={{
        width: "80%",
        height: listItemSeparatorHeight,
        alignSelf: "center",
      }}
    />
  );
}

export default function ShowDay({
  version = "0.0.0",
  dailyData,
  onPomoDrawerPress,
  currentItemId,
}) {
  const itemHeight = listItemSeparatorHeight + pomoHeight;
  const drawerFlatListRef = useRef(null);
  useEffect(() => {
    if (drawerFlatListRef.current) {
      drawerFlatListRef.current.scrollToIndex({
        index: Math.floor(currentItemId / 2),
      });
    }
  }, [drawerFlatListRef.current, currentItemId]);

  return (
    <View style={styles.pomoftheDay}>
      {/* Date header */}
      <View
        style={{
          height: 50,
          width: "98%",
          backgroundColor: colors.secondary + "B0",
          borderRadius: 10,
          marginTop: 5,
          alignSelf: "center",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <AppButton
          iconName="calendar-multiselect"
          iconColor={colors.white}
          iconSize={45}
          onPress={() =>
            console.log("calendar icon pressed :", today, typeof today)
          }
          roundFeedback
          style={{
            position: "absolute",
            opacity: 0.8,
            left: 5,
          }}
        />
        <TouchableOpacity
          style={{
            padding: 5,
            paddingHorizontal: 10,
          }}
          onPress={() => {
            console.log("date pressed :", today);
          }}
        >
          <AppText
            style={{
              fontSize: 17,
              alignSelf: "center",
              textDecorationLine: "underline",
              opacity: 0.8,
              color: colors.white,
            }}
          >
            {date}
          </AppText>
        </TouchableOpacity>
        <AppText
          style={{
            fontSize: 15,
            // textDecorationLine: "underline",
            opacity: 0.8,
            color: colors.white,
            position: "absolute",
            right: 15,
          }}
        >
          {version}
        </AppText>
      </View>
      <FlatList
        data={dailyData}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        contentContainerStyle={{
          paddingRight: 10,
          paddingVertical: 10,
        }}
        ref={drawerFlatListRef}
        getItemLayout={(data, index) => ({
          length: itemHeight,
          offset: itemHeight * index - itemHeight - 15,
          index,
        })}
        renderItem={({ item }) => (
          <>
            {Boolean((item.id + 1) % 2) && (
              <View
                style={{
                  height: "100%",
                  width: 60,
                  padding: 5,
                }}
              >
                <View
                  style={{
                    flex: 1,
                    justifyContent: "space-around",
                    alignItems: "center",
                  }}
                >
                  <AppText style={{ opacity: 0.6, fontSize: 16 }}>
                    {item.hour}
                  </AppText>
                </View>
              </View>
            )}
            <PomodoroDrawer
              item={item}
              onPress={() => onPomoDrawerPress(item.id)}
              width={pomoWidth}
              active={item.active}
              viewed={currentItemId == item.id}
            />
          </>
        )}
        ItemSeparatorComponent={ListItemSeparator}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  pomoftheDay: {
    flex: 1,
    padding: 5,
  },
  separator: {
    height: 1,
    width: "60%",
    backgroundColor: colors.grey,
    opacity: 0.5,
  },
});
