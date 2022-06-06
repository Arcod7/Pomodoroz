import React, { useContext, useEffect, useRef, useState } from "react";
import { FlatList, TouchableOpacity, View } from "react-native";
import { PomodoroDrawer } from "../components/PomodoroItem";
import colors from "../config/colors";
import AppText from "../components/AppText";
import { date, today } from "../config/date";
import AppButton from "../components/AppButton";
import { ThemeContext } from "../../context-store/context";
import { FAB } from "react-native-paper";
import { screenWidth } from "../config/utils";

const listItemSeparatorHeight = 10;
const pomoWidth = screenWidth / 3 - 10; //105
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
  selectedPomosId,
  setSelectedPomosId,
  onSubmit,
  inSelection = false,
  setInSelection,
}) {
  const { theme } = useContext(ThemeContext);
  const itemHeight = listItemSeparatorHeight + pomoHeight;
  const drawerFlatListRef = useRef(null);
  useEffect(() => {
    if (drawerFlatListRef.current) {
      drawerFlatListRef.current.scrollToIndex({
        index: Math.floor(currentItemId / 2),
      });
    }
  }, [drawerFlatListRef.current, currentItemId]);
  const selectItem = id =>
    selectedPomosId.includes(id)
      ? setSelectedPomosId(items => items.filter(i => i != id))
      : setSelectedPomosId(items => [...items, id]);
  const onItemPress = (id: number) => {
    if (inSelection) {
      selectItem(id);
    } else {
      onPomoDrawerPress(id);
    }
  };
  const noItemsSelected = selectedPomosId.length < 1;

  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: 5,
        paddingTop: 3,
        backgroundColor: colors(theme).surface(16),
        elevation: 16,
        borderTopRightRadius: 20,
        borderBottomRightRadius: 20,
      }}
    >
      {/* Date header */}
      <View
        style={{
          height: 50,
          width: "98%",
          backgroundColor: colors(theme).background,
          borderRadius: 10,
          marginTop: 5,
          alignSelf: "center",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <AppButton
          iconName="calendar-multiselect"
          iconColor={colors(theme).onSurfaceDisabled}
          iconSize={45}
          onPress={() =>
            console.log("calendar icon pressed :", today, typeof today)
          }
          nativeFeedback
          style={{
            position: "absolute",
            opacity: 0.8,
            left: 5,
          }}
          disabled
        />
        <TouchableOpacity
          style={{
            padding: 5,
            paddingHorizontal: 10,
          }}
          onPress={() => {
            console.log("date pressed :", today);
          }}
          disabled //! change this when save day function added
        >
          <AppText
            style={{
              fontSize: 17,
              alignSelf: "center",
              textDecorationLine: "underline",
              opacity: 0.8,
              color: colors(theme).onSurfaceHighEmphasis,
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
            color: colors(theme).onSurfaceDisabled,
            position: "absolute",
            right: 15,
          }}
        >
          {version}
        </AppText>
      </View>
      <View style={{ flex: 1, paddingHorizontal: 10 }}>
        <FlatList
          data={dailyData}
          keyExtractor={item => item.id.toString()}
          numColumns={2}
          contentContainerStyle={{
            // paddingRight: 10,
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
                    <AppText
                      style={{
                        opacity: 0.6,
                        fontSize: 16,
                        color: colors(theme).onSurface,
                      }}
                    >
                      {item.hour}
                    </AppText>
                  </View>
                </View>
              )}
              <PomodoroDrawer
                item={item}
                onPress={() => onItemPress(item.id)}
                onLongPress={() => {
                  setInSelection(true);
                  selectItem(item.id);
                }}
                width={pomoWidth}
                active={item.active}
                viewed={currentItemId == item.id}
                inSelection={inSelection}
                isSelected={selectedPomosId.includes(item.id)}
              />
            </>
          )}
          ItemSeparatorComponent={ListItemSeparator}
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={{ justifyContent: "center" }}
        />
        <FAB
          visible={inSelection}
          disabled={noItemsSelected}
          style={{
            position: "absolute",
            bottom: 10,
            right: 10,
            backgroundColor: noItemsSelected
              ? colors(theme).onSurfaceDisabled
              : colors(theme).primary,
          }}
          icon="pencil"
          color={colors(theme).onPrimary}
          onPress={onSubmit}
        />
        <FAB
          visible={inSelection}
          small
          style={{
            position: "absolute",
            bottom: 10,
            left: 10,
            backgroundColor:
              theme == "light"
                ? colors(theme).secondaryLight
                : colors(theme).secondary,
          }}
          icon="arrow-left"
          color={colors(theme).onSecondary}
          onPress={() => {
            setInSelection(false);
            setSelectedPomosId([]);
          }}
        />
      </View>
    </View>
  );
}
