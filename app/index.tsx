import CategoryList from "@/components/categoryList";
import { View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../components/Header";
import { wp } from "../theme/index";

export default function Index() {
  const { width } = useWindowDimensions();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Header />
      <View
        style={{
          gap: wp(8),
          marginHorizontal: width < 768 ? wp(2.75) : wp(5),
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
