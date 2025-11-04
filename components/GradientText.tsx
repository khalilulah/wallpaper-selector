import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Platform, Text } from "react-native";

const GradientText = ({
  children,
  style,
  numberOfLines,
}: {
  children: string;
  style?: any;
  numberOfLines?: number;
}) => {
  if (Platform.OS === "web") {
    return (
      <Text
        numberOfLines={numberOfLines}
        style={[
          style,
          {
            backgroundImage: `linear-gradient(180deg, #000000, #a6a2a2ff)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            display: "-webkit-box",
            WebkitLineClamp: numberOfLines,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          },
        ]}
      >
        {children}
      </Text>
    );
  }
  return (
    <MaskedView
      maskElement={
        <Text
          numberOfLines={numberOfLines}
          style={[style, { backgroundColor: "transparent" }]}
        >
          {children}
        </Text>
      }
    >
      <LinearGradient
        colors={["#000000", "#FFFFFF"]} // top transparent → white bottom
        start={{ x: 0, y: 1 }}
        end={{ x: 0, y: 0 }}
      >
        <Text style={[style, { opacity: 0 }]} numberOfLines={numberOfLines}>
          {children}
        </Text>
      </LinearGradient>
    </MaskedView>
  );
};

export default GradientText;
