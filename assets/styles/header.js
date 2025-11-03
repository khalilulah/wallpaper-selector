const { StyleSheet } = require("react-native");
import { theme, wp } from "@/theme/index";

const styles = StyleSheet.create({
  header: {
    padding: wp(5),
    borderBottomWidth: 1,
    borderBottomColor: "#0000001A",
    marginBottom: wp(2),
  },
  headerTitle: {
    fontFamily: theme.fonts.poppins.bold,
    fontSize: theme.fontSize.lg,
    color: theme.colors.text,
  },
  headerSubtitle: {
    fontFamily: theme.fonts.poppins.regular,
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },

  parentContainer: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.navBorder,
  },
  iconContainerActive: {
    display: "flex",
    flexDirection: "row",
    backgroundColor: "#F0F0F0",
    borderRadius: 100,
    padding: wp(2.5),
  },
  drawerItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: wp(3),
    paddingHorizontal: wp(5),
    gap: wp(3),
  },
  iconContainer: {
    marginRight: wp(3),
    display: "flex",
    flexDirection: "row",
  },
  drawerLabel: {
    fontFamily: theme.fonts.poppins.regular,
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
  },
});

export default styles;
