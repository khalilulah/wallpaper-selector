import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import { Platform, StyleSheet, Text } from "react-native";
import { theme } from "../theme";

export function GradientText({
  children,
  style,
}: {
  children: string;
  style?: any;
}) {
  if (Platform.OS === "web") {
    return (
      <Text
        style={[
          styles.text,
          style,
          {
            backgroundImage: `linear-gradient(90deg, ${theme.colors.gradient1}, ${theme.colors.gradient2})`,
            WebkitBackgroundClip: "text",
            color: "transparent",
            WebkitTextFillColor: "transparent",
            display: "inline",
          },
        ]}
      >
        {children}
      </Text>
    );
  }
  return (
    <MaskedView
      maskElement={<Text style={[styles.text, style]}>{children}</Text>}
    >
      <LinearGradient
        colors={[theme.colors.gradient1, theme.colors.gradient2]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Text style={[styles.text, style, { opacity: 0 }]}>{children}</Text>
      </LinearGradient>
    </MaskedView>
  );
}

const styles = StyleSheet.create({
  text: {
    fontFamily: theme.fonts.clash.medium,
  },
});
