import SaveIcon from "@/assets/icons/Frame111.svg";
import SavedIcon from "@/assets/icons/Frame117.svg";
import styles from "@/assets/styles/wallpaperDetailStyle";
import { hp, theme, wp } from "@/theme";
import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  ImageBackground,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { GradientText } from "./Gradient";
import { GradientBorderText } from "./GradientBorderText";

type NatureItem = {
  id: number;
  categoryName: string;
  image: any;
  saved: boolean;
};

type SavedWallpapersProps = {
  data: NatureItem[];
  onToggleFavorite: (itemId: number) => void;
  onItemPress?: (item: NatureItem) => void;
};

const SavedWallpapers: React.FC<SavedWallpapersProps> = ({
  data,
  onToggleFavorite,
  onItemPress,
}) => {
  const { width } = useWindowDimensions();
  const savedItems = data.filter((item) => item.saved);
  const savedIconSize = wp(1.79);
  const numColumns = width < 800 ? 2 : width < 1200 ? 3 : 4;
  const itemWidth = width < 800 ? "48%" : width < 1200 ? "30%" : "22%";

  const renderEmptyComponent = () => (
    <View
      style={{
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
        marginTop: wp(4),
        gap: wp(0.7),
      }}
    >
      <Image
        source={require("../assets/images/Group33.png")}
        style={{
          width: width < 768 ? wp(45) : wp(50),
          height: width < 768 ? hp(25) : hp(40),
          resizeMode: "contain",
        }}
      />
      <Text
        style={{
          fontSize: width < 768 ? theme.fontSize.md : theme.fontSize.xxl,
          color: theme.colors.ligthText,
        }}
      >
        No Saved Wallpapers
      </Text>
      <Text
        style={{
          fontSize: width < 768 ? theme.fontSize.xs : theme.fontSize.md,
          color: theme.colors.ligthText,
        }}
      >
        Start saving your favorite wallpapers to see them here
      </Text>
      <TouchableOpacity
        style={{
          backgroundColor: theme.colors.gradient1,
          width: 210,
          paddingVertical: 10,
          borderRadius: 25,
        }}
        onPress={() => router.replace("/wallpaperDetails")}
      >
        <Text
          style={{
            fontSize: theme.fontSize.md,
            color: theme.colors.primary,
            textAlign: "center",
          }}
        >
          Browse Wallpapers
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <FlatList
      key={`saved-list-${numColumns}`} // ✅ Forces re-render when numColumns changes
      data={savedItems}
      keyExtractor={(item) => item.id.toString()}
      numColumns={numColumns}
      contentContainerStyle={{
        gap: wp(2),
        marginVertical: wp(2),
      }}
      showsVerticalScrollIndicator={false}
      columnWrapperStyle={{
        justifyContent: "space-between",
        marginBottom: wp(2),
      }}
      ListHeaderComponent={() => (
        <View>
          <View
            style={{
              gap: wp(0.8),
              width: width < 768 ? "100%" : "60%",
            }}
          >
            <GradientText
              style={{
                fontSize:
                  width > 900 ? theme.fontSize.xxxl : theme.fontSize.xxl,
              }}
            >
              Saved Wallpapers
            </GradientText>
            <Text
              style={{
                fontSize: width > 1000 ? theme.fontSize.xl : theme.fontSize.md,
                color: "#575757",
                fontFamily: theme.fonts.poppins.regular,
              }}
            >
              Your saved wallpapers collection
            </Text>
          </View>
        </View>
      )}
      ListEmptyComponent={renderEmptyComponent}
      renderItem={({ item }) => (
        <View key={item.id} style={styles.itemContainer}>
          <ImageBackground
            source={item.image}
            style={styles.backgroundImage}
            imageStyle={{ borderRadius: wp(1) }}
          >
            <TouchableOpacity>
              {item.saved ? (
                <SavedIcon
                  width={savedIconSize}
                  style={{ alignSelf: "flex-end" }}
                />
              ) : (
                <SaveIcon
                  width={savedIconSize}
                  style={{ alignSelf: "flex-end" }}
                />
              )}
            </TouchableOpacity>
            <View>
              <Text style={styles.ItemcategoryText}>
                {item.categoryName} {item.id}
              </Text>
              <GradientBorderText textStyle={styles.gradientBorderTextStyle}>
                {item.categoryName}
              </GradientBorderText>
            </View>
          </ImageBackground>
        </View>
      )}
    />
  );
};

export default SavedWallpapers;
