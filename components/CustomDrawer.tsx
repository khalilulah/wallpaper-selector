import styles from "@/assets/styles/header";
import { DrawerContentScrollView } from "@react-navigation/drawer";
import { usePathname, useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import Home from "../assets/icons/GridNine.svg";
import Browse from "../assets/icons/Gridsix.svg";
// import Profile from "../assets/icons/profile.svg";
// import Settings from "../assets/icons/settings.svg";
import { theme } from "../theme";

type DrawerItemProps = {
  label: string;
  icon: React.ReactNode;

  isActive: boolean;
  onPress: () => void;
};

function DrawerItem({ label, icon, isActive, onPress }: DrawerItemProps) {
  return (
    <View style={styles.parentContainer}>
      <TouchableOpacity
        onPress={onPress}
        style={styles.drawerItem}
        activeOpacity={0.7}
      >
        <View
          style={[styles.iconContainer, isActive && styles.iconContainerActive]}
        >
          <View style={[styles.iconContainer]}>{icon}</View>
          <Text style={[styles.drawerLabel]}>{label}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

export function CustomDrawer(props: any) {
  const pathname = usePathname();
  const router = useRouter();

  const iconSize = theme.iconSizes.md;
  const iconColor = theme.colors.text;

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
      icon: <Browse width={iconSize} height={iconSize} fill={iconColor} />,
      route: "/Saved" as const,
    },
    {
      label: "Settings",
      icon: <Browse width={iconSize} height={iconSize} fill={iconColor} />,
      route: "/Settings" as const,
    },
  ];

  return (
    <DrawerContentScrollView {...props}>
      {/* Header */}

      {/* Menu Items */}
      <View>
        {menuItems.map((item) => {
          const isActive = pathname === item.route;
          return (
            <DrawerItem
              key={item.route}
              label={item.label}
              icon={item.icon}
              isActive={isActive}
              onPress={() => {
                router.push(item.route);
                props.navigation.closeDrawer();
              }}
            />
          );
        })}
      </View>
    </DrawerContentScrollView>
  );
}
