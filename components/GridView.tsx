import { hp, theme, wp } from "@/theme";
import React, { useState } from "react";
import { Dimensions, Text, View } from "react-native";
import SquareFour from "../assets/icons/SquaresFour.svg";
import { GradientText } from "./Gradient";

const GridView = () => {
  const [screenWidth, setScreenWidth] = useState(
    () => Dimensions.get("window").width
  );
  const iconSize = wp(3.09);
  const iconColor = theme.colors.text;
  return (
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
  );
};

export default GridView;
