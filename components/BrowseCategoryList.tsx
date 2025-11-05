import styles from "@/assets/styles/categoryStyle";
import { hp, theme, wp } from "@/theme";
import { Category } from "@/types/type";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  ImageBackground,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import Rows from "../assets/icons/Rows.svg";
import SquareFour from "../assets/icons/SquaresFour.svg";
import categories from "../categories";
import { GradientText } from "./Gradient";
import { GradientBorderText } from "./GradientBorderText";

interface CategoryListProps {
  HomePage: boolean;
  showAllItems?: boolean;
}

const CategoryList = ({
  HomePage,
  showAllItems = false,
}: CategoryListProps) => {
  const { width, height } = useWindowDimensions();
  const [showAll, setShowAll] = useState(false);
  const [listView, setListView] = useState(true);

  // Responsive logic using width directly
  const numColumns = width >= 1440 ? 3 : width >= 824 ? 2 : 1;
  const iconSize = width < 1168 ? wp(5.2) : wp(2.49);
  const iconColor = theme.colors.text;

  const displayedCategories =
    showAllItems || showAll ? categories : categories.slice(0, 3);

  const renderItem = ({ item }: { item: Category }) =>
    listView ? (
      <TouchableOpacity onPress={() => router.push("/wallpaperDetails")}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            borderBottomWidth: 1,
            borderBottomColor: "#0000001A",
            paddingVertical: wp(2),
          }}
        >
          <Image
            source={item.image}
            style={{
              width: width < 768 ? 200 : wp(18),
              height: hp(20),
              borderRadius: wp(1),
              marginRight: width < 768 ? wp(2) : wp(3),
            }}
            resizeMode="cover"
          />
          <View style={{ flex: 1, width: wp(20) }}>
            <View style={{ marginBottom: wp(1) }}>
              <Text
                style={{
                  fontSize:
                    width < 768 ? theme.fontSize.lg : theme.fontSize.xxl,
                  fontFamily: theme.fonts.poppins.medium,
                  color: theme.colors.textSecondary,
                }}
              >
                {item.categoryName}
              </Text>
              <Text
                style={{
                  fontSize: theme.fontSize.sm,
                  fontFamily: theme.fonts.poppins.regular,
                  color: theme.colors.textSecondary,
                  marginTop: hp(0.5),
                }}
                numberOfLines={2}
              >
                {item.description}
              </Text>
            </View>
            <Text
              style={{
                fontSize: theme.fontSize.xxs,
                fontFamily: theme.fonts.poppins.regular,
                color: theme.colors.textSecondary,
                width: width < 1168 ? 100 : wp(8),
                textAlign: "center",
                paddingVertical: 2,
                borderRadius: wp(1),
                marginTop: hp(0.5),
                backgroundColor: "#8787871A",
              }}
            >
              {item.numberOfItems} Wallpapers
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    ) : (
      <TouchableOpacity
        style={{ flex: 1 / numColumns }}
        onPress={() => router.push("/wallpaperDetails")}
      >
        <ImageBackground
          style={[styles.card, { width: "100%" }]}
          source={item.image}
          imageStyle={styles.image}
        >
          <Text style={styles.title}>{item.categoryName}</Text>
          <Text style={styles.description}>{item.description}</Text>

          <GradientBorderText
            textStyle={{
              fontFamily: theme.fonts.poppins.regular,
              fontSize: theme.fontSize.xs,
              color: theme.colors.text,
            }}
          >
            {item.numberOfItems} Wallpapers
          </GradientBorderText>
        </ImageBackground>
      </TouchableOpacity>
    );

  return (
    <FlatList
      data={displayedCategories}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderItem}
      numColumns={listView ? 1 : numColumns}
      key={listView ? "list" : numColumns.toString()}
      columnWrapperStyle={
        !listView && numColumns > 1
          ? { justifyContent: "space-between", columnGap: wp(3) }
          : undefined
      }
      contentContainerStyle={{
        paddingBottom: hp(10),
      }}
      ItemSeparatorComponent={() => <View style={{ height: hp(2) }} />}
      scrollEnabled={true}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={() =>
        HomePage ? (
          <View>
            <View
              style={{
                gap: wp(1.8),
                marginVertical: hp(5),
                width: width < 768 ? "100%" : "60%",
              }}
            >
              <GradientText style={{ fontSize: theme.fontSize.xxxl }}>
                Discover Beautiful Wallpapers
              </GradientText>
              <Text
                style={{
                  fontSize: theme.fontSize.xl,
                  color: "#575757",
                  fontFamily: theme.fonts.poppins.regular,
                }}
              >
                Discover curated collections of stunning wallpapers. Browse by
                category, preview in full-screen, and set your favorites.
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom: hp(0.9),
              }}
            >
              <Text
                style={{
                  fontSize: theme.fontSize.xxl,
                  color: theme.colors.textSecondary,
                  fontFamily: theme.fonts.poppins.medium,
                }}
              >
                Categories
              </Text>
              <TouchableOpacity onPress={() => setShowAll(!showAll)}>
                <Text
                  style={{
                    fontSize: theme.fontSize.xl,
                    color: theme.colors.ligthText,
                    fontFamily: theme.fonts.poppins.regular,
                  }}
                >
                  {showAll ? "See Less" : "See All"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <>
            <View
              style={{
                gap: wp(0.8),
                marginVertical: hp(5),
                width: width < 768 ? "100%" : "60%",
              }}
            >
              <GradientText style={{ fontSize: theme.fontSize.xxxl }}>
                Browse Categories
              </GradientText>
              <Text
                style={{
                  fontSize: theme.fontSize.xl,
                  color: "#575757",
                  fontFamily: theme.fonts.poppins.regular,
                }}
              >
                Explore our curated collections of stunning wallpapers
              </Text>
            </View>
            <TouchableOpacity
              style={{ alignItems: "flex-end", marginBottom: wp(2) }}
              onPress={() => setListView(!listView)}
            >
              {listView ? (
                <SquareFour
                  width={iconSize}
                  height={iconSize}
                  fill={iconColor}
                />
              ) : (
                <Rows width={iconSize} height={iconSize} fill={iconColor} />
              )}
            </TouchableOpacity>
          </>
        )
      }
    />
  );
};

export default CategoryList;
