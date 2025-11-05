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
  tagText: {
    fontSize: theme.fontSize.xxs,
    fontFamily: theme.fonts.poppins.regular,
    color: theme.colors.textSecondary,
    textAlign: "center",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: wp(1),
    backgroundColor: "#8787871A",
  },
  iconStyle: {
    padding: 6.53,
    backgroundColor: "#7C7C7C1A",
    borderRadius: 7.5,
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
  radioInner: {
    width: 15,
    height: 15,
    borderRadius: 7.5,
    backgroundColor: "#FBB03B",
  },
  radioInner2: {
    width: 15,
    height: 15,
    borderRadius: 5,
    backgroundColor: "#FBB03B",
  },
  radioOuter2: {
    width: 30,
    height: 30,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#FBB03B",
    justifyContent: "center",
    alignItems: "center",
  },
  radioOuter: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#FBB03B",
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    fontFamily: theme.fonts.poppins.regular,
    fontSize: theme.fontSize.xl,
  },
  tagText: {
    fontSize: theme.fontSize.xxs,
    fontFamily: theme.fonts.poppins.regular,
    color: theme.colors.textSecondary,
    textAlign: "center",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: wp(1),
    backgroundColor: "#8787871A",
  },
  iconStyle: {
    padding: 6.53,
    backgroundColor: "#7C7C7C1A",
    borderRadius: 5,
  },
  radioContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp(1),
  },
  radioDesc: {
    fontSize: theme.fontSize.sm,
    fontFamily: theme.fonts.poppins.semibold,
    color: theme.colors.textSecondary,
  },
  radioLabel: {
    fontSize: theme.fontSize.xs,
    fontFamily: theme.fonts.poppins.regular,
    color: "#9C9C9C",
  },
  ContainerRadio: {
    borderWidth: 1,
    borderColor: "#0000001A",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    padding: wp(1),

    borderRadius: wp(0.7),
    gap: wp(1.2),
  },
});

export default styles;
