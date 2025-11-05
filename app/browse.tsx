import BrowseCategoryList from "@/components/BrowseCategoryList";
import Header from "@/components/Header";
import { hp, wp } from "@/theme";
import React from "react";
import { View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const browse = () => {
  const { width } = useWindowDimensions();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Header />
      <View
        style={{
          gap: wp(8),
          marginHorizontal: width < 768 ? wp(2.75) : wp(5),
          flex: 1,
        }}
      >
        <View
          style={{
            gap: wp(1.8),
            marginVertical: hp(0.7),
            flex: 1,
          }}
        >
          <BrowseCategoryList HomePage={false} showAllItems={true} />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default browse;
