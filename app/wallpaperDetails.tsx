import styles from "@/assets/styles/wallpaperDetailStyle";
import { GradientBorderText } from "@/components/GradientBorderText";
import GradientText from "@/components/GradientText";
import Header from "@/components/Header";
import { theme, wp } from "@/theme";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Image, ImageBackground, ScrollView, Text, View } from "react-native";
import SaveIcon from "../assets/icons/Frame111.svg";
import SavedIcon from "../assets/icons/Frame117.svg";
import Group from "../assets/icons/Group.svg";
import Settings from "../assets/icons/setting.svg";
import Share from "../assets/icons/share.svg";
import Vector from "../assets/icons/Vector.svg";
import nature from "../nature";

const wallpaperDetails = () => {
  const iconSize = wp(1.19);
  const savedIconSize = wp(1.79);
  const iconColor = theme.colors.text;
  return (
    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
      <Header />
      <View
        style={{
          marginHorizontal: wp(5),
          marginVertical: wp(2),
          flex: 1,
          flexDirection: "row",
        }}
      >
        <View style={{ width: "50%" }}>
          <View style={styles.backbtnContainer}>
            <Vector width={30} height={iconSize} fill={iconColor} />
            <Text style={styles.backbtnText}>Back to Categories</Text>
          </View>
          <View>
            <View style={{ marginVertical: wp(1.5) }}>
              <Text
                style={{
                  fontSize: theme.fontSize.sxxl,
                  fontFamily: theme.fonts.poppins.regular,
                }}
              >
                Nature
              </Text>
            </View>
            <View style={styles.arrayContainer}>
              {nature.map((item, index) => (
                <View key={index} style={styles.itemContainer}>
                  <ImageBackground
                    source={item.image}
                    style={styles.backgroundImage}
                    imageStyle={{ borderRadius: wp(1) }}
                  >
                    {item.saved ? (
                      <SaveIcon
                        width={savedIconSize}
                        style={{ alignSelf: "flex-end" }}
                      />
                    ) : (
                      <SavedIcon
                        width={savedIconSize}
                        style={{ alignSelf: "flex-end" }}
                      />
                    )}
                    <View>
                      <Text style={styles.ItemcategoryText}>
                        {item.categoryName} {item.id}
                      </Text>
                      <GradientBorderText
                        textStyle={styles.gradientBorderTextStyle}
                      >
                        {item.categoryName}
                      </GradientBorderText>
                    </View>
                  </ImageBackground>
                </View>
              ))}
            </View>
          </View>
        </View>
        <LinearGradient
          colors={["#FFFFFF00", "#FFFFFF"]}
          start={{ x: 0, y: 1 }}
          end={{ x: 0, y: 0 }}
          style={{
            width: "50%",
            padding: wp(4),
            borderRadius: wp(2),
          }}
        >
          <View style={{ display: "flex", flexDirection: "row" }}>
            <View
              style={{
                width: "50%",
                gap: wp(2),
                display: "flex",
              }}
            >
              <Text
                style={{
                  fontSize: theme.fontSize.xl,
                  fontFamily: theme.fonts.poppins.semibold,
                  color: theme.colors.textSecondary,
                }}
              >
                Preview
              </Text>

              <View>
                <Text
                  style={{
                    fontWeight: "600",
                    color: theme.colors.textSecondary,
                  }}
                >
                  Name
                </Text>
                <Text style={{ color: "#555" }}>Nature 1</Text>
              </View>

              <View>
                <Text
                  style={{
                    fontWeight: "600",
                    color: theme.colors.textSecondary,
                  }}
                >
                  Tags
                </Text>
                <View
                  style={{ flexDirection: "row", flexWrap: "wrap", gap: wp(2) }}
                >
                  <Text>Nature</Text>
                  <Text>Ambience</Text>
                  <Text>Flowers</Text>
                </View>
              </View>

              <View>
                <Text
                  style={{
                    fontWeight: "600",
                    color: theme.colors.textSecondary,
                  }}
                >
                  Description
                </Text>
                <GradientText
                  numberOfLines={5}
                  style={{ fontSize: theme.fontSize.sm }}
                >
                  Discover the pure beauty of "Natural Essence" – your gateway
                  to authentic, nature-inspired experiences. Let this unique
                  collection elevate your senses and connect you with the
                  unrefined elegance of the natural world. Embrace "Natural
                  Essence" for a truly organic transformation in your daily
                  life.
                </GradientText>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  gap: wp(4),
                  marginTop: wp(2),
                }}
              >
                <Share width={savedIconSize} />
                <Settings width={savedIconSize} />
                <Group width={savedIconSize} />
              </View>
            </View>
            <View style={{ width: "40%" }}>
              <Image
                source={require("../assets/images/Group1.png")}
                style={{ width: "140%", height: wp(35), resizeMode: "contain" }}
              />
            </View>
          </View>
        </LinearGradient>
      </View>
    </ScrollView>
  );
};

export default wallpaperDetails;
