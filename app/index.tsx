import CategoryList from "@/components/categoryList";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../components/Header";
import { theme, wp } from "../theme/index";

export default function Index() {
  const logoSize = theme.iconSizes.sm;
  const listLogoSize = theme.iconSizes.md;
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Header />
      <View
        style={{
          gap: wp(8),
          marginHorizontal: wp(5),
          flex: 1,
        }}
      >
        <View style={{ flex: 1 }}>
          <CategoryList HomePage={true} />
        </View>
      </View>
    </SafeAreaView>
  );
}
