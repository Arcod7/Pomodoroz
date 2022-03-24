import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";
import { TextInput } from "react-native-paper";
import colors from "../config/colors";
import AppText from "./AppText";
import Icon from "./Icon";

export default function SelectableItemList({
  data = [],
  itemStyle = {},
  numColumns = 1,
  isIcons = false,
  isColors = false,
  iconSelection = false,
  handleDelete = () => null,
  deletableItems = false,
  setState = () => null,
  selectedColor = colors.secondaryLight,
  initialSelectedItem = { id: 0, content: "dumbell", selected: false },
}) {
  let initialTotalItems = 300;
  const [dataToRender, setDataToRender] = useState(
    iconSelection ? data.slice(0, initialTotalItems) : data
  );
  const [renderingNewData, setRenderingNewData] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [query, setQuery] = useState(""); //? hold the search text
  function refreshList() {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1);
  }

  function selectItem(selectedItem) {
    var newData = dataToRender.map(item =>
      item.id === selectedItem.id
        ? { id: selectedItem.id, content: selectedItem.content, selected: true } // { ...d, name: typeof d.name + "s hihi" }
        : { id: item.id, content: item.content, selected: false }
    );
    setState(selectedItem);
    setDataToRender(newData);
    refreshList();
  }
  const handleSearch = text => {
    const formattedQuery = text.toLowerCase();
    const filteredData = data.filter(item =>
      item.content.includes(formattedQuery)
    );
    setDataToRender(filteredData);
    setQuery(text);
  };
  useEffect(() => {
    setTimeout(() => selectItem(initialSelectedItem), 10);
    if (iconSelection) {
      setRenderingNewData(true);
      setTimeout(() => setRenderingNewData(false), 2000);
    }
  }, []);

  useEffect(() => {
    if (!iconSelection) {
      setDataToRender(data);
    }
  }, [data]);

  return (
    <View style={styles.container}>
      {iconSelection && (
        <TextInput
          mode="outlined"
          label="Search"
          placeholder="Nom de l'icône..."
          value={query}
          onChangeText={text => handleSearch(text)}
          selectionColor={colors.secondarySoft}
          outlineColor={colors.transp}
          activeOutlineColor={colors.darkerGrey}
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
        data={dataToRender}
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
            onLongPress={() => {
              if (deletableItems) {
                Alert.alert(
                  "Voulez-vous vraiment supprimer cette icône ?",
                  "",
                  [
                    {
                      text: "Supprimer",
                      onPress: () => handleDelete(item.id),
                      style: "destructive",
                    },
                    { text: "Annuler" },
                  ]
                );
              }
            }}
          >
            {isIcons && (
              <Icon name={item.content} size={50} color={colors.black} />
            )}
            {isColors && item.selected && <Icon name="check-bold" size={25} />}
          </TouchableOpacity>
        )}
        keyExtractor={item => item.id.toString()}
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
        onEndReached={() => {
          if (iconSelection && !!!query) {
            setRenderingNewData(true);
            let newItemsNumber = 100;
            setDataToRender(
              data.slice(0, dataToRender.length + newItemsNumber)
            );
            setTimeout(() => setRenderingNewData(false), 10);
          }
        }}
        onEndReachedThreshold={0.5}
        ListFooterComponent={() => (
          <>
            {renderingNewData && (
              <View
                style={{
                  height: 100,
                  width: "100%",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Icon name="loading" size={70} color={colors.black} />
              </View>
            )}
            {isIcons && <View style={{ width: "100%", height: 70 }} />}
          </>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
