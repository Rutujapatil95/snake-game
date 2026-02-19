import React from "react";
import { View, Dimensions } from "react-native";

const { width } = Dimensions.get("window");
const GRID_SIZE = 20;
const CELL_SIZE = width / GRID_SIZE;

export default function Food({ position }) {
  return (
    <View
      style={{
        position: "absolute",
        width: CELL_SIZE,
        height: CELL_SIZE,
        left: position.x * CELL_SIZE,
        top: position.y * CELL_SIZE,
        backgroundColor: "#FF3B3B",
        borderRadius: CELL_SIZE / 2,
        shadowColor: "#FF3B3B",
        shadowOpacity: 1,
        shadowRadius: 10,
        elevation: 10,
      }}
    />
  );
}
