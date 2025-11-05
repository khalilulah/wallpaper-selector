import { theme, wp } from "@/theme";
import React, { useEffect, useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import Close from "../assets/icons/Frame183.svg";
import Saved from "../assets/icons/Frame36.svg";
import Group from "../assets/icons/Group.svg";
import Settings from "../assets/icons/setting.svg";
import Share from "../assets/icons/share.svg";
import styles from "../assets/styles/wallpaperDetailStyle";
import GradientText from "./GradientText";
import SetUpModal from "./SetUpModal";

interface WallpaperModalProps {
  visible: boolean;
  item: any;
  onClose: () => void;
  onToggleFavorite: (itemId: number) => void;
}

const WallpaperModal: React.FC<WallpaperModalProps> = ({
  visible,
  item,
  onClose,
  onToggleFavorite,
}) => {
  if (!item) return null;
  const { width, height } = useWindowDimensions();
  const iconSize = wp(1.19);
  const favouriteIconSize = wp(2.09);
  const iconColor = theme.colors.text;
  const savedIconSize = wp(2.79);
  const closeIconSize = wp(5.79);
  const [smallModal, setSmallModal] = useState(false);

  useEffect(() => {
    if (width >= 792 && smallModal) {
      setSmallModal(false);
    }
  }, [width]);

  const handleSmallSetUP = () => {
    setSmallModal(true);
  };

  const handleToggleFavorite = () => {
    if (item?.id) {
      onToggleFavorite(item.id);
    }
  };

  return (
    <>
      <Modal
        animationType="slide"
        transparent={true}
        visible={visible}
        onRequestClose={onClose}
      >
        <Pressable
          style={{
            flex: 1,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            justifyContent: "center",
            alignItems: "center",
          }}
          onPress={onClose}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{
              width: "90%",
              padding: wp(4),
              borderRadius: wp(2),
              marginHorizontal: "auto",
              gap: wp(3),
              display: "flex",
              backgroundColor: "#FFFFFF",
            }}
          >
            <TouchableOpacity
              onPress={onClose}
              style={{ alignSelf: "flex-end" }}
            >
              <Close width={closeIconSize} />
            </TouchableOpacity>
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
                    {item.categoryName} {item.id}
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
                style={{
                  width: "40%",
                  alignSelf: "center",
                  marginRight: wp(4),
                }}
              >
                <Image
                  source={item.image}
                  style={{
                    width: "140%",
                    height: wp(65),
                    resizeMode: "contain",
                  }}
                />
              </View>
            </View>
            <View
              style={{
                display: "flex",
                gap: wp(1.5),
                justifyContent: "flex-end",
                marginTop: 10,
                marginHorizontal: "auto",
              }}
            >
              <TouchableOpacity onPress={handleToggleFavorite}>
                <View
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    backgroundColor: item.saved ? "#FBB03B" : "#F8F8F8",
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
                      color: item.saved ? "#FFFFFF" : "#000000",
                    }}
                  >
                    {item.saved ? "Saved to Favorites" : "Save to Favorites"}
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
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
                onPress={handleSmallSetUP}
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
              </TouchableOpacity>
            </View>
          </ScrollView>
        </Pressable>
      </Modal>

      <SetUpModal visible={smallModal} onClose={() => setSmallModal(false)} />
    </>
  );
};

export default WallpaperModal;
