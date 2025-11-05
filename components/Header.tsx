import { DrawerActions } from "@react-navigation/native";
import { useNavigation } from "expo-router";
import {
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import List from "../assets/icons/List.svg";
import Vscode from "../assets/icons/vscode.svg";
import styles from "../assets/styles/homePage";
import { theme, wp } from "../theme/index";

const Header = () => {
  const logoSize = theme.iconSizes.sm;
  const listLogoSize = theme.iconSizes.md;
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  return (
    <View>
      <View
        style={[styles.navBar, { padding: width < 1000 ? wp(2.45) : wp(4.45) }]}
      >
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
