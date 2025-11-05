import { GradientText } from "@/components/Gradient";
import Header from "@/components/Header";
import ToggleButton from "@/components/ToggleButton";
import { theme, wp } from "@/theme";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import GroupDown from "../assets/icons/GroupDown.svg";

const Settings = () => {
  const [autoRotation, setAutoRotation] = useState(false);
  const { width } = useWindowDimensions();

  return (
    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
      <Header />
      <View
        style={{
          gap: wp(8),
          marginHorizontal: width < 768 ? wp(2.75) : wp(5),
          marginVertical: wp(2),
        }}
      >
        <View>
          <View
            style={{
              gap: wp(0.1),
              width: width < 768 ? "100%" : "60%",
            }}
          >
            <GradientText
              style={{
                fontSize:
                  width > 900 ? theme.fontSize.xxxl : theme.fontSize.xxl,
              }}
            >
              Settings
            </GradientText>
            <Text
              style={{
                fontSize: width > 1000 ? theme.fontSize.xl : theme.fontSize.md,
                color: "#575757",
                fontFamily: theme.fonts.poppins.regular,
              }}
            >
              Customize your Wallpaper Studio experience
            </Text>
          </View>
        </View>

        <View
          style={{
            width: "100%",
            borderWidth: 1,
            borderRadius: wp(1),
            borderColor: "#0000001A",
            display: "flex",
            gap: wp(2),
            flexDirection: width < 968 ? "column" : "row",
            alignItems: "center",
            paddingVertical: 30,
            justifyContent: "space-around",
          }}
        >
          <View style={{ width: width < 968 ? "90%" : "45%" }}>
            <View>
              <Text
                style={{
                  fontSize: theme.fontSize.xxl,
                  fontFamily: theme.fonts.poppins.medium,
                  color: theme.colors.textSecondary,
                }}
              >
                Wallpaper Setup
              </Text>
              <Text
                style={{
                  fontSize: theme.fontSize.xs,
                  fontFamily: theme.fonts.poppins.regular,
                  color: theme.colors.textSecondary,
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
                padding: wp(1),
                gap: wp(1.2),
                borderRadius: wp(0.7),
                marginTop: 40,
                paddingVertical: 30,
              }}
            >
              <Text
                style={{
                  fontSize: theme.fontSize.xl,
                  fontFamily: theme.fonts.poppins.regular,
                  color: theme.colors.textSecondary,
                }}
              >
                Image Quality
              </Text>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderWidth: 1,
                  borderColor: "#0000001A",
                  borderRadius: wp(0.7),
                  padding: 10,
                }}
              >
                <Text
                  style={{
                    fontSize: theme.fontSize.xs,
                    fontFamily: theme.fonts.poppins.regular,
                    color: "#9C9C9C",
                  }}
                >
                  High ( Best Quality )
                </Text>
                <View
                  style={{
                    alignItems: "flex-end",
                    height: "100%",
                  }}
                >
                  <GroupDown width={40} />
                </View>
              </View>
            </View>
            <View
              style={{
                borderWidth: 1,
                borderColor: "#0000001A",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                padding: wp(1),
                borderRadius: wp(0.7),
                gap: wp(1.2),
                marginTop: 40,
                paddingVertical: 30,
              }}
            >
              <View style={{ width: "65%" }}>
                <Text
                  style={{
                    fontSize: theme.fontSize.xl,
                    fontFamily: theme.fonts.poppins.regular,
                    color: theme.colors.textSecondary,
                  }}
                >
                  Notification
                </Text>
                <Text
                  style={{
                    fontSize: theme.fontSize.xs,
                    fontFamily: theme.fonts.poppins.regular,
                    color: "#9C9C9C",
                  }}
                >
                  Get notified about new wallpapers and updates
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
            <View
              style={{
                display: "flex",
                flexDirection: width < 1010 ? "column" : "row",
                gap: wp(1.5),
                justifyContent: "flex-end",
                marginTop: 12,
              }}
            >
              <TouchableOpacity
                style={{
                  display: "flex",
                  flexDirection: "row",
                  backgroundColor: "#F8F8F8",
                  width: width < 1010 ? "100%" : 200,
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 10,
                  borderRadius: 24,
                  gap: wp(0.5),
                }}
              >
                <Text
                  style={{
                    fontFamily: theme.fonts.poppins.regular,
                    fontSize: theme.fontSize.xs,
                  }}
                >
                  Cancel
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#FBB03B",
                  width: width < 1010 ? "100%" : 200,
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
                  Save Settings
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <Image
            source={require("../assets/images/GroupPhone.png")}
            style={{
              width: width < 968 ? "100%" : "30%",
              height: width < 968 ? wp(80) : wp(30),
              resizeMode: "contain",
            }}
          />
        </View>
      </View>
    </ScrollView>
  );
};

export default Settings;
