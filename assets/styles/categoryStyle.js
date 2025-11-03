const { StyleSheet } = require("react-native");
import { theme, wp } from "../../theme";

const styles = StyleSheet.create({
  card: {
    marginBottom: wp(4.54),
    gap: wp(0.9),
    display: "flex",
    justifyContent: "flex-end",
    paddingLeft: wp(1.6),
    paddingBottom: wp(1.6),
    borderRadius: wp(5.9),
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    width: wp(90.09),
    height: 390.7,
  },
  image: {
    borderRadius: wp(1.9),
  },
  title: {
    fontSize: theme.fontSize.xl,
    color: theme.colors.text,
    fontFamily: theme.fonts.poppins.semibold,
  },
  description: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.text,
    fontFamily: theme.fonts.poppins.regular,
  },
  count: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.text,
    fontFamily: theme.fonts.poppins.regular,
  },
});

export default styles;
