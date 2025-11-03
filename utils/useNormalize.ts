import { useEffect, useState } from "react";
import { Dimensions, PixelRatio } from "react-native";

// Determine the base width dynamically based on breakpoints
const getBaseWidth = (width: number) => {
  if (width >= 1024) return 1440;
  if (width >= 768) return 1024;
  return 375;
};

// This hook returns a normalize() function that updates when width changes
export const useNormalize = () => {
  const [width, setWidth] = useState(Dimensions.get("window").width);

  useEffect(() => {
    const sub = Dimensions.addEventListener("change", ({ window }) => {
      setWidth(window.width);
    });
    return () => sub?.remove();
  }, []);

  const normalize = (size: number) => {
    const baseWidth = getBaseWidth(width);
    const scale = width / baseWidth;
    const newSize = size * scale;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  };

  return normalize;
};
