import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Icon from "../components/Icon";
import { PomodoroDrawer } from "../components/PomodoroItem";
import colors from "../config/colors";
import routes from "../config/routes";
import AppText from "../components/AppText";
import {
  currentCompareHour,
  date,
  renderLeftHour,
  today,
} from "../config/date";
import AppButton from "../components/AppButton";
import { getActiveItem } from "../config/data";

const listItemSeparatorHeight = 10;
const pomoWidth = 105;
const pomoHeight = pomoWidth;

function ListItemSeparator() {
  return (
    <View
      style={{
        width: "80%",
        height: listItemSeparatorHeight,
        // backgroundColor: colors.black,
        alignSelf: "center",
      }}
    />
  );
}

const data = [
  { id: 0, text: "0" },
  { id: 1, text: "1" },
  { id: 2, text: "2" },
  { id: 3, text: "3" },
  { id: 4, text: "4" },
  { id: 5, text: "5" },
];

export default function ShowDay({
  route,
  navigation,
  data: { dailyData, setDailyData },
  finishedLoading = false,
  preciseScroll = false,
}) {
  // console.log(route.params);
  // const [refreshing, setRefreshing] = useState(false);

  // const handleDelete = (object: any) => {
  //   // Increment the hour to test things

  //   const newData = dailyData.map(d =>
  //     d.id === object.id ? { ...d, name: typeof d.name + "s hihi" } : d
  //   );
  //   setDailyData(newData);
  // };

  const itemHeight = listItemSeparatorHeight + pomoHeight;
  const drawerFlatListRef = useRef(null);
  useEffect(() => {
    if (drawerFlatListRef.current) {
      navigation.navigate(routes.HOME, {
        drawerRef: drawerFlatListRef,
        dailyData,
        setDailyData,
      });
    }
    // setTimeout(() => getActiveItem(dailyData), 5000);
  }, []);
  useEffect(() => {
    // console.log("loading Update");
    if (finishedLoading) {
      let activeItem = getActiveItem(dailyData);
      navigation.setParams({
        id: !!activeItem ? activeItem.id : 0,
      });
    }
  }, [finishedLoading]);
  useLayoutEffect(() => {
    navigation.setParams({ data: { dailyData, setDailyData } });
  }, [dailyData]);

  useEffect(() => {
    navigation.setParams({
      preciseScroll,
    });
  }, [preciseScroll]);

  return (
    // <TouchableWithoutFeedback onPressIn={() => console.log("FlatList Pressed")}>
    <View style={styles.pomoftheDay}>
      {/* Date header */}
      <View
        style={{
          height: 50,
          width: "98%",
          backgroundColor: colors.secondary + "B0",
          // paddingRight: 30,
          borderRadius: 10,
          marginTop: 5,
          // marginHorizontal: 5,
          marginBottom: 0,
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
      </View>
      <FlatList
        data={dailyData}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        contentContainerStyle={{
          paddingRight: 10,
          paddingVertical: 10,
        }}
        // columnWrapperStyle={{
        //   justifyContent: "center",
        // }}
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
                  {/* <View style={styles.separator} /> */}
                  <AppText style={{ opacity: 0.6, fontSize: 16 }}>
                    {item.hour}
                  </AppText>
                  {/* <View style={styles.separator} /> */}
                </View>
              </View>
            )}
            <PomodoroDrawer
              item={item}
              onPress={() => {
                navigation.setParams({
                  id: item.id.toString(),
                });
                navigation.closeDrawer();
              }}
              width={pomoWidth}
              active={item.active}
            />
          </>
        )}
        ItemSeparatorComponent={ListItemSeparator}
        showsVerticalScrollIndicator={false}
      />
    </View>
    // </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  pomoftheDay: {
    flex: 1,
    padding: 5,
    // height: "50%",
  },
  separator: {
    height: 1,
    width: "60%",
    backgroundColor: colors.grey,
    opacity: 0.5,
  },
});
