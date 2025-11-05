import { DrawerActions } from "@react-navigation/native";
import { useNavigation, usePathname, useRouter } from "expo-router";
import {
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import Gearsix from "../assets/icons/GearSix.svg";
import Home from "../assets/icons/GridNine.svg";
import Browse from "../assets/icons/Gridsix.svg";
import Heart from "../assets/icons/Heart.svg";
import List from "../assets/icons/List.svg";
import Vscode from "../assets/icons/vscode.svg";
import styles from "../assets/styles/homePage";
import { theme, wp } from "../theme/index";

const Header = () => {
  const logoSize = theme.iconSizes.sm;
  const listLogoSize = theme.iconSizes.md;
  const iconSize = theme.iconSizes.md;
  const iconColor = theme.colors.text;
  const navigation = useNavigation();
  const router = useRouter();
  const pathname = usePathname();
  const { width } = useWindowDimensions();

  const menuItems = [
    {
      label: "Home",
      icon: <Home width={iconSize} height={iconSize} fill={iconColor} />,
      route: "/" as const,
    },
    {
      label: "Browse",
      icon: <Browse width={iconSize} height={iconSize} fill={iconColor} />,
      route: "/browse" as const,
    },
    {
      label: "Saved",
      icon: <Gearsix width={iconSize} height={iconSize} fill={iconColor} />,
      route: "/Saved" as const,
    },
    {
      label: "Settings",
      icon: <Heart width={iconSize} height={iconSize} fill={iconColor} />,
      route: "/Settings" as const,
    },
  ];

  // Navbar for width > 1000
  if (width >= 1000) {
    return (
      <View style={[styles.navBar, { padding: wp(4.45) }]}>
        <View style={styles.navContainer}>
          <Vscode width={logoSize} height={logoSize} fill="#000" />
          <Text style={styles.logoText}>Wallpaper Studio</Text>
        </View>

        {/* Navbar menu items */}
        <View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
          {menuItems.map((item) => {
            const isActive = pathname === item.route;
            return (
              <TouchableOpacity
                key={item.route}
                onPress={() => router.push(item.route)}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 8,
                  paddingVertical: 8,
                  paddingHorizontal: 16,
                  borderRadius: 8,
                  backgroundColor: isActive ? "#F5F5F5" : "transparent",
                }}
                activeOpacity={0.7}
              >
                {item.icon}
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: isActive ? "600" : "400",
                    color: isActive
                      ? theme.colors.textSecondary
                      : theme.colors.textSecondary,
                  }}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  }

  // Sidebar trigger for width < 1000
  return (
    <View>
      <View style={[styles.navBar, { padding: wp(2.45) }]}>
        <View style={styles.navContainer}>
          <Vscode width={logoSize} height={logoSize} fill="#000" />
          <Text style={styles.logoText}>Wallpaper Studio</Text>
        </View>
        <TouchableOpacity
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        >
          <List width={listLogoSize} height={listLogoSize} fill="#000" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;
