import styles from "@/assets/styles/wallpaperDetailStyle";
import { GradientBorderText } from "@/components/GradientBorderText";
import GradientText from "@/components/GradientText";
import Header from "@/components/Header";
import { theme, wp } from "@/theme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
import {
  Image,
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import SaveIcon from "../assets/icons/Frame111.svg";
import SavedIcon from "../assets/icons/Frame117.svg";
import Saved from "../assets/icons/Frame36.svg";
import Group from "../assets/icons/Group.svg";
import Settings from "../assets/icons/setting.svg";
import Share from "../assets/icons/share.svg";
import Vector from "../assets/icons/Vector.svg";
import WallpaperModal from "../components/SaveModal";
import SetUpModal from "../components/SetUpModal";
import WallpaperSetUp from "../components/WallpaperSetup";
import natureData from "../nature";

type NatureItem = {
  id: number;
  categoryName: string;
  image: any;
  saved: boolean;
};
const wallpaperDetails = () => {
  const { width, height } = useWindowDimensions();
  const iconSize = wp(1.19);
  const favouriteIconSize = wp(1.09);
  const iconColor = theme.colors.text;
  const [modalVisible, setModalVisible] = useState(false);
  const [upSetpmodal, setUpSetModal] = useState(false);
  const [smallModal, setSmallModal] = useState(false);
  const savedIconSize = wp(1.79);
  const [selectedItem, setSelectedItem] = useState<NatureItem | null>(null);
  const [nature, setNature] = useState<NatureItem[]>(natureData);

  useEffect(() => {
    if (width >= 792 && modalVisible) {
      setModalVisible(false);
    }
    if (width <= 792 && upSetpmodal) {
      setUpSetModal(false);
    }
    if (width >= 792 && setSmallModal) {
      setSmallModal(false);
    }
  }, [width, modalVisible]);

  useEffect(() => {
    const loadSavedWallpapers = async () => {
      const storedData = await AsyncStorage.getItem("savedWallpapers");
      if (storedData) {
        setNature(JSON.parse(storedData));
      }
    };
    loadSavedWallpapers();
  }, []);

  const handleItemPress = (item: any) => {
    if (width < 792) {
      setSelectedItem(item);
      setModalVisible(true);
    }
  };

  const handleSetUP = () => {
    if (width > 792) {
      setUpSetModal(true);
    } else {
      setSmallModal(true);
    }
  };

  const handleSmallSetUP = () => {
    if (width > 792) {
      setSmallModal(true);
    }
  };

  const toggleFavorite = async (itemId: number) => {
    setNature((prevNature) => {
      const updated = prevNature.map((item) =>
        item.id === itemId ? { ...item, saved: !item.saved } : item
      );

      // Save to AsyncStorage
      AsyncStorage.setItem("savedWallpapers", JSON.stringify(updated));

      // Update selectedItem if it's the one being toggled
      if (selectedItem?.id === itemId) {
        setSelectedItem((prev) =>
          prev ? { ...prev, saved: !prev.saved } : null
        );
      }

      return updated;
    });
  };

  return (
    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
      <Header />
      <View
        style={{
          marginHorizontal: width < 768 ? wp(2.75) : wp(5),
          marginVertical: wp(2),
          flex: 1,
          flexDirection: "row",
          gap: width < 1040 ? "2%" : width > 1600 ? wp(1) : wp(1),
        }}
      >
        <View
          style={{
            width:
              width < 791
                ? "100%"
                : width < 950
                ? "60%"
                : width < 1045
                ? "50%"
                : width < 1215
                ? "69%"
                : width < 1360
                ? "39%"
                : width > 1440
                ? "50%"
                : "53%",
          }}
        >
          <View style={styles.backbtnContainer}>
            <Vector width={30} height={iconSize} fill={iconColor} />
            <Text style={styles.backbtnText}>Back to Categories</Text>
          </View>
          <View>
            <View style={{ marginVertical: wp(1.5) }}>
              <Text
                style={{
                  fontSize:
                    width < 1215 ? theme.fontSize.xxl : theme.fontSize.sxxl,
                  fontFamily: theme.fonts.poppins.regular,
                }}
              >
                Nature
              </Text>
            </View>
            <View style={styles.arrayContainer}>
              {nature.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.itemContainer}
                  onPress={() => handleItemPress(item)}
                  activeOpacity={width < 791 ? 0.7 : 1}
                >
                  <ImageBackground
                    source={item.image}
                    style={styles.backgroundImage}
                    imageStyle={{ borderRadius: wp(1) }}
                  >
                    <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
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
                      <GradientBorderText
                        textStyle={styles.gradientBorderTextStyle}
                      >
                        {item.categoryName}
                      </GradientBorderText>
                    </View>
                  </ImageBackground>
                </TouchableOpacity>
              ))}
            </View>

            <WallpaperModal
              visible={modalVisible}
              item={selectedItem}
              onClose={() => setModalVisible(false)}
              onToggleFavorite={toggleFavorite}
            />
            <WallpaperSetUp
              visible={upSetpmodal}
              onClose={() => setUpSetModal(false)}
            />
            <SetUpModal
              visible={smallModal}
              onClose={() => setSmallModal(false)}
            />
          </View>
        </View>
        <LinearGradient
          colors={["#FFFFFF00", "#FFFFFF"]}
          start={{ x: 0, y: 1 }}
          end={{ x: 0, y: 0 }}
          style={{
            width:
              width < 950
                ? "40%"
                : width < 1045
                ? "50%"
                : width < 1215
                ? "30%"
                : width < 1360
                ? "59%"
                : width > 1440
                ? "49%"
                : "44%",
            padding: wp(4),
            borderRadius: wp(2),
            gap: wp(3),
            display: width < 791 ? "none" : "flex",
          }}
        >
          <View
            style={{
              display: "flex",
              flexDirection: width > 1500 ? "row" : "column-reverse",
            }}
          >
            <View
              style={{
                width: "50%",
                gap: wp(2),
                display: "flex",
              }}
            >
              <Text
                style={{
                  fontSize:
                    width < 1217 ? theme.fontSize.xl : theme.fontSize.xxl,
                  fontFamily: theme.fonts.poppins.semibold,
                  color: theme.colors.textSecondary,
                }}
              >
                Preview
              </Text>

              <View>
                <Text
                  style={{
                    fontFamily: theme.fonts.poppins.regular,
                    fontSize: theme.fontSize.xs,
                    color: theme.colors.ligthText,
                  }}
                >
                  Name
                </Text>
                <Text
                  style={{
                    fontFamily:
                      width < 1217
                        ? theme.fonts.poppins.semibold
                        : theme.fonts.poppins.bold,
                    fontSize:
                      width < 1217 ? theme.fontSize.lg : theme.fontSize.xxl,
                    color: theme.colors.textSecondary,
                  }}
                >
                  Nature 1
                </Text>
              </View>

              <View
                style={{
                  gap: wp(0.5),
                }}
              >
                <Text
                  style={{
                    fontFamily: theme.fonts.poppins.regular,
                    fontSize: theme.fontSize.xs,
                    color: theme.colors.ligthText,
                  }}
                >
                  Tags
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    flexWrap: "wrap",
                    gap: wp(0.5),
                  }}
                >
                  <Text style={styles.tagText}>Nature</Text>
                  <Text style={styles.tagText}>Ambience</Text>
                  <Text style={styles.tagText}>Flowers</Text>
                </View>
              </View>

              <View
                style={{
                  gap: wp(0.5),
                }}
              >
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
                  gap: wp(1),
                  marginTop: wp(2),
                }}
              >
                <Share width={savedIconSize} style={styles.iconStyle} />
                <Settings width={savedIconSize} style={styles.iconStyle} />
                <Group width={savedIconSize} style={styles.iconStyle} />
              </View>
            </View>
            <View
              style={{ width: "40%", alignSelf: "center", marginRight: wp(4) }}
            >
              <Image
                source={require("../assets/images/Group1.png")}
                style={{ width: "140%", height: wp(35), resizeMode: "contain" }}
              />
            </View>
          </View>
          <View
            style={{
              display: "flex",
              flexDirection: width < 1220 ? "column" : "row",
              gap: wp(1.5),
              justifyContent: "flex-end",
            }}
          >
            <TouchableOpacity
              onPress={() => {
                // Get the first item's ID for demo, or use selectedItem if available
                const itemId = selectedItem?.id || nature[0]?.id;
                if (itemId) toggleFavorite(itemId);
              }}
            >
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  backgroundColor: "#F8F8F8",
                  width: 200,
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 10,
                  borderRadius: 24,
                  gap: wp(0.5),
                }}
              >
                <Saved width={favouriteIconSize} />
                <Text
                  style={{
                    fontFamily: theme.fonts.poppins.regular,
                    fontSize: theme.fontSize.xs,
                  }}
                >
                  Save to Favorites
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleSetUP}>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#FBB03B",
                  width: 200,
                  padding: 10,
                  borderRadius: 24,
                  gap: wp(0.5),
                }}
              >
                <Text
                  style={{
                    fontFamily: theme.fonts.poppins.regular,
                    fontSize: theme.fontSize.xs,
                    color: "#FFFFFF",
                  }}
                >
                  Set to Wallpaper
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>
    </ScrollView>
  );
};

export default wallpaperDetails;
