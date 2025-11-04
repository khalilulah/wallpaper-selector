import styles from "@/assets/styles/categoryStyle";
import { hp, theme, wp } from "@/theme";
import { Category } from "@/types/type";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  FlatList,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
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
  const [showAll, setShowAll] = useState(false);
  const iconSize = wp(3.09);
  const iconColor = theme.colors.text;
  const [numColumns, setNumColumns] = useState(() => {
    const { width } = Dimensions.get("window");
    return width >= 1024 ? 3 : width >= 768 ? 2 : 1;
  });

  // Track screen width for responsive styling
  const [screenWidth, setScreenWidth] = useState(
    () => Dimensions.get("window").width
  );

  const displayedCategories =
    showAllItems || showAll ? categories : categories.slice(0, 3);

  React.useEffect(() => {
    const onChange = ({ window }: { window: any }) => {
      setNumColumns(window.width >= 1440 ? 3 : window.width >= 824 ? 2 : 1);
      setScreenWidth(window.width); // Update screen width on resize
    };
    const subscription = Dimensions.addEventListener("change", onChange);
    return () => subscription?.remove();
  }, []);

  const renderItem = ({ item }: { item: Category }) => (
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
      numColumns={numColumns}
      key={numColumns}
      columnWrapperStyle={
        numColumns > 1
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
                width: screenWidth < 768 ? "100%" : "60%",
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
                width: screenWidth < 768 ? "100%" : "60%",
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
            <View style={{ alignItems: "flex-end", marginBottom: wp(2) }}>
              <SquareFour width={iconSize} height={iconSize} fill={iconColor} />
            </View>
          </>
        )
      }
    />
  );
};

export default CategoryList;
