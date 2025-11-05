import { theme, wp } from "@/theme";
import React, { useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import Active from "../assets/icons/Activate.svg";
import styles from "../assets/styles/wallpaperDetailStyle";
import ToggleButton from "./ToggleButton";

interface WallpaperModalProps {
  visible: boolean;

  onClose: () => void;
}

const SetUpModal: React.FC<WallpaperModalProps> = ({
  visible,

  onClose,
}) => {
  const { width, height } = useWindowDimensions();
  const [autoRotation, setAutoRotation] = useState(false);
  const [selectedOption, setSelectedOption] = useState("1");
  const [selectedOption2, setSelectedOption2] = useState("A");
  const iconSize = wp(1.19);
  const favouriteIconSize = wp(2.09);
  const iconColor = theme.colors.text;
  const savedIconSize = wp(2.79);
  const closeIconSize = wp(5.79);

  const options = [
    { id: "1", name: "Fit", label: "Scale to fit without cropping" },
    { id: "2", name: "Fill", label: "Scale to fill the entire screen" },
    { id: "3", name: "Stretch", label: "Stretch to fill the screen" },
    { id: "4", name: "Tile", label: "Repeat the image to fill the screen" },
  ];

  const options2 = [
    { id: "A", name: "Lock Wallpaper", label: "Prevent accidental changes" },
    {
      id: "B",
      name: "Sync Across Devices",
      label: "Keep wallpaper consistent on all devices",
    },
  ];

  return (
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
            width: "85%",
            padding: wp(4),
            borderRadius: wp(2),
            marginHorizontal: "auto",
            marginTop: wp(2),
            gap: wp(3),
            display: "flex",
            backgroundColor: "#FFFFFF",
          }}
        >
          <View>
            <Text
              style={{
                fontFamily: theme.fonts.poppins.medium,
                fontSize: theme.fontSize.xl,
              }}
            >
              Wallpaper Setup
            </Text>
            <Text
              style={{
                fontFamily: theme.fonts.poppins.regular,
                fontSize: theme.fontSize.xs,
              }}
            >
              Configure your wallpaper settings and enable auto-rotation
            </Text>
          </View>

          <View
            style={{
              borderWidth: 1,
              borderColor: "#0000001A",
              display: "flex",
              flexDirection: width < 1200 ? "column" : "row",
              padding: wp(2),
              marginTop: wp(2),
              borderRadius: wp(0.7),
              gap: wp(0.2),
            }}
          >
            <View style={{ width: width < 1200 ? "100%" : "50%", gap: 8 }}>
              <Text
                style={{
                  fontFamily: theme.fonts.poppins.medium,
                  fontSize: theme.fontSize.lg,
                }}
              >
                Activate Wallpaper
              </Text>
              <Text
                style={{
                  fontFamily: theme.fonts.poppins.regular,
                  fontSize: theme.fontSize.xs,
                  color: "#9C9C9C",
                }}
              >
                Set the selected wallpaper as your desktop background
              </Text>
            </View>
            <View
              style={{
                width: "50%",
                alignItems: width < 1200 ? "flex-start" : "flex-end",
                marginTop: width < 1200 ? 10 : 0,
              }}
            >
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  width: 144,
                  borderRadius: 38,
                  backgroundColor: theme.colors.ActiveBackground,
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  height: 44,
                }}
              >
                <Active width={iconSize} />
                <Text>Activated</Text>
              </View>
            </View>
          </View>
          <View style={{ gap: wp(1), marginTop: wp(1) }}>
            <Text style={styles.label}>Dsiplay mode</Text>
            {options.map((option) => (
              <Pressable
                key={option.id}
                style={styles.ContainerRadio}
                onPress={() => setSelectedOption(option.id)}
              >
                <View style={styles.radioOuter}>
                  {selectedOption === option.id && (
                    <View style={styles.radioInner} />
                  )}
                </View>
                <View>
                  <Text style={styles.radioDesc}>{option.name}</Text>
                  <Text style={styles.radioLabel}>{option.label}</Text>
                </View>
              </Pressable>
            ))}
          </View>
          <View
            style={[
              styles.ContainerRadio,
              { marginTop: 40, paddingVertical: 30 },
            ]}
          >
            <View style={{ width: "65%" }}>
              <Text style={styles.radioDesc}>Auto - Rotation</Text>
              <Text style={styles.radioLabel}>
                Automatically change your wallpaper at regular intervals
              </Text>
            </View>
            <View
              style={{ alignItems: "flex-end", width: "30%", height: "100%" }}
            >
              <ToggleButton
                value={autoRotation}
                onValueChange={setAutoRotation}
              />
            </View>
          </View>
          <View style={{ gap: wp(1), marginTop: wp(1) }}>
            <Text style={styles.label}>Advanced Settings</Text>
            {options2.map((option) => (
              <Pressable
                key={option.id}
                style={styles.ContainerRadio}
                onPress={() => setSelectedOption2(option.id)}
              >
                <View style={styles.radioOuter2}>
                  {selectedOption2 === option.id && (
                    <View style={styles.radioInner2} />
                  )}
                </View>
                <View style={{ width: "90%" }}>
                  <Text style={styles.radioDesc}>{option.name}</Text>
                  <Text
                    style={[
                      styles.radioLabel,
                      {
                        fontSize:
                          width < 1300 ? theme.fontSize.xs : theme.fontSize.xxs,
                      },
                    ]}
                  >
                    {option.label}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </Pressable>
    </Modal>
  );
};

export default SetUpModal;
