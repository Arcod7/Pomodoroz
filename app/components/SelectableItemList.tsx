import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  Image,
} from "react-native";
import colors from "../config/colors";
import AppButton from "./AppButton";
import Icon from "./Icon";

export default function SelectableItemList({
  data = [],
  itemStyle = {},
  numColumns = 1,
  isIcons = false,
  isColors = false,
  setState = () => null,
  selectedColor = colors.secondaryLight,
}) {
  const [dataSource, setDataSource] = useState(data);
  const [refreshing, setRefreshing] = useState(false);

  function refreshList() {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1);
  }

  function selectItem(selectedItem) {
    var newData = dataSource.map(item =>
      item.id === selectedItem.id
        ? { id: selectedItem.id, content: selectedItem.content, selected: true } // { ...d, name: typeof d.name + "s hihi" }
        : { id: item.id, content: item.content, selected: false }
    );
    setState(selectedItem.content);
    setDataSource(newData);
    refreshList();
  }
  //   function goToStore () {
  //     this.props.navigation.navigate("Expenses", {
  //       selected: this.state.selected,
  //     });
  // }

  return (
    <View style={styles.container}>
      <FlatList
        refreshing={refreshing}
        data={dataSource}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              { height: 10, width: 10 },
              itemStyle,
              {
                backgroundColor: item.selected
                  ? isColors
                    ? item.content
                    : selectedColor
                  : isColors
                  ? item.content
                  : colors.black + "30",
              },
            ]}
            onPress={() => selectItem(item)}
          >
            {isIcons && (
              <Icon name={item.content} size={50} color={colors.black} />
            )}
            {isColors && item.selected && <Icon name="check-bold" size={25} />}
          </TouchableOpacity>
        )}
        keyExtractor={item => item.id.toString()}
        extraData={dataSource}
        numColumns={numColumns}
        columnWrapperStyle={
          isIcons
            ? {
                justifyContent: "center",
              }
            : null
        }
        horizontal={isColors}
        showsHorizontalScrollIndicator={!isColors}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: "#A9A3F8",
    // paddingVertical: 50,
    // position: "relative",
  },
});
