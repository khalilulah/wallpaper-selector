import Header from "@/components/Header";
import SavedWallpapers from "@/components/SavedWallpapers";
import natureData from "@/nature";
import { wp } from "@/theme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native"; // 👈 add this
import React, { useCallback, useState } from "react";
import { View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type NatureItem = {
  id: number;
  categoryName: string;
  image: any;
  saved: boolean;
};

const Saved = () => {
  const [nature, setNature] = useState<NatureItem[]>(natureData);
  const { width } = useWindowDimensions();

  // ✅ Load latest data whenever this screen comes into focus
  useFocusEffect(
    useCallback(() => {
      const loadSavedWallpapers = async () => {
        const storedData = await AsyncStorage.getItem("savedWallpapers");
        if (storedData) {
          setNature(JSON.parse(storedData));
        }
      };
      loadSavedWallpapers();
    }, [])
  );

  const toggleFavorite = async (itemId: number) => {
    const updated = nature.map((item) =>
      item.id === itemId ? { ...item, saved: !item.saved } : item
    );
    setNature(updated);
    await AsyncStorage.setItem("savedWallpapers", JSON.stringify(updated));
  };

  const handleItemPress = (item: NatureItem) => {
    console.log("Pressed item:", item.categoryName);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <Header />
      <View
        style={{
          flex: 1,
          gap: wp(8),
          marginHorizontal: width < 768 ? wp(2.75) : wp(5),
        }}
      >
        <SavedWallpapers
          data={nature}
          onToggleFavorite={toggleFavorite}
          onItemPress={handleItemPress}
        />
      </View>
    </SafeAreaView>
  );
};

export default Saved;
