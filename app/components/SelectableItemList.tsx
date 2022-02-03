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
import { TextInput } from "react-native-paper";
import colors from "../config/colors";
import AppButton from "./AppButton";
import AppText from "./AppText";
import Icon from "./Icon";

export default function SelectableItemList({
  data = [],
  itemStyle = {},
  numColumns = 1,
  isIcons = false,
  isColors = false,
  iconSelection = false,
  setState = () => null,
  selectedColor = colors.secondaryLight,
  initialSelectedItem = { id: 0, content: "dumbell", selected: false },
}) {
  const [dataSource, setDataSource] = useState(data);
  const [refreshing, setRefreshing] = useState(false);
  const [query, setQuery] = useState(""); //? hold the search text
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
    setState(selectedItem);
    setDataSource(newData);
    refreshList();
  }
  const handleSearch = text => {
    const formattedQuery = text.toLowerCase();
    const filteredData = data.filter(item =>
      item.content.includes(formattedQuery)
    );
    setDataSource(filteredData);
    setQuery(text);
  };
  useEffect(() => {
    selectItem(initialSelectedItem);
  }, []);

  useEffect(() => {
    setDataSource(data);
  }, [data]);

  return (
    <View style={styles.container}>
      {iconSelection && (
        <TextInput
          mode="outlined"
          label="Search"
          placeholder="Nom de l'icône..."
          value={query}
          onChangeText={text => {
            // setQuery(text);
            // console.log("baha");
            handleSearch(text);
          }}
          selectionColor={colors.secondarySoft}
          outlineColor={colors.transp}
          activeOutlineColor={colors.darkerGrey}
          // autoComplete={false}
          style={[
            {
              paddingLeft: 15,
              fontSize: 20,
              backgroundColor: colors.white,
            },
          ]}
          theme={{ colors: { text: colors.black } }}
          left={
            <TextInput.Icon
              name={() => (
                <Icon
                  name="image-search-outline"
                  size={50}
                  // style={{
                  //   backgroundColor: selectedColor.content,
                  // }}
                  color={colors.black}
                />
              )}
              style={{
                marginRight: 20,
                height: 60,
                width: 60,
                borderRadius: 20,
              }}
            />
          }
        />
      )}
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
