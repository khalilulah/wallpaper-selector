import { wp } from "@/theme";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, TextStyle, View, ViewStyle } from "react-native";

type GradientBorderTextProps = {
  children: any;
  gradientColors?: readonly [string, string, ...string[]];

  textStyle?: TextStyle;
  containerStyle?: ViewStyle;
};

export function GradientBorderText({
  children,

  textStyle,
  containerStyle,
}: GradientBorderTextProps) {
  return (
    <LinearGradient
      colors={[
        "#FFFFFF",
        "rgba(207, 207, 207, 0)",
        "rgba(238, 238, 238, 0)",
        "#FFFFFF",
      ]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      locations={[0, 0, 0.1597, 1]}
      style={[styles.gradientBorder, containerStyle, { borderRadius: wp(10) }]}
    >
      <View style={styles.innerContent}>
        <Text style={[styles.text, textStyle]}>{children}</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradientBorder: {
    alignSelf: "flex-start",
  },
  innerContent: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  blurContent: {
    borderRadius: wp(7),
    overflow: "hidden",
  },
  text: {
    fontSize: 14,
  },
});
