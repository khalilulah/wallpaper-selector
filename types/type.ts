import { ImageSourcePropType } from "react-native";

export interface Category {
  id: number;
  categoryName: string;
  numberOfItems: number;
  description: string;
  image: ImageSourcePropType;
}
