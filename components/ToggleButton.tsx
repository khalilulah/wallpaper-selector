import React, { useState } from "react";
import { Animated, Pressable, StyleSheet } from "react-native";

interface ToggleButtonProps {
  value?: boolean;
  onValueChange?: (value: boolean) => void;
}

const ToggleButton: React.FC<ToggleButtonProps> = ({
  value = false,
  onValueChange,
}) => {
  const [isEnabled, setIsEnabled] = useState(value);
  const [animatedValue] = useState(new Animated.Value(value ? 1 : 0));

  const toggleSwitch = () => {
    const newValue = !isEnabled;
    setIsEnabled(newValue);

    Animated.timing(animatedValue, {
      toValue: newValue ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();

    onValueChange?.(newValue);
  };

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 22], // Moves 20px to the right
  });

  const backgroundColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["#E0E0E0", "#FBB03B"], // Gray to Orange
  });

  return (
    <Pressable onPress={toggleSwitch}>
      <Animated.View style={[styles.toggleContainer, { backgroundColor }]}>
        <Animated.View
          style={[styles.toggleCircle, { transform: [{ translateX }] }]}
        />
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  toggleContainer: {
    width: 48,
    height: 26,
    borderRadius: 13,
    justifyContent: "center",
    padding: 2,
  },
  toggleCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 2.5,
    elevation: 4,
  },
});

export default ToggleButton;
