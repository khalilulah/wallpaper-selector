import { theme, wp } from "@/theme/index";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  backbtnText: {
    fontSize: theme.fontSize.lg,
    fontFamily: theme.fonts.poppins.regular,
    color: theme.colors.ligthText,
    marginLeft: wp(1),
  },
  backbtnContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
  arrayContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    gap: wp(1),
  },
  itemContainer: {
    width: wp(12),
    marginBottom: wp(1),
    borderRadius: wp(1),
    overflow: "hidden",
  },
  ItemcategoryText: {
    color: theme.colors.primary,
    fontSize: theme.fontSize.lg,
    fontFamily: theme.fonts.poppins.regular,
    paddingVertical: wp(0.5),
  },
  gradientBorderTextStyle: {
    fontFamily: theme.fonts.poppins.regular,
    fontSize: theme.fontSize.xs,
    color: theme.colors.text,
    height: wp(1.5),
    alignItems: "center",
  },

  backgroundImage: {
    width: "100%",
    height: 290.71,
    justifyContent: "space-between",
    alignItems: "stretch",
    paddingVertical: wp(1),
    paddingHorizontal: wp(1),
  },
});

export default styles;
