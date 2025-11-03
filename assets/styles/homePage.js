import { theme, wp } from "@/theme/index";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  navBar: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    height: 98,
    borderBottomWidth: 1,
    borderBottomColor: "#0000001A",
    padding: wp(4.45),
  },
  navContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
  logoText: {
    fontFamily: theme.fonts.poppins.regular,
    fontSize: theme.fontSize.xs,
    alignSelf: "center",
    textAlign: "center",
    marginLeft: wp(1.81),
    includeFontPadding: false,
    textAlignVertical: "center",
  },
});

export default styles;
