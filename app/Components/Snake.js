import React from "react";
import { View, Dimensions } from "react-native";

const { width } = Dimensions.get("window");
const GRID_SIZE = 20;
const CELL_SIZE = width / GRID_SIZE;

export default function Snake({ body }) {
  return body.map((segment, index) => (
    <View
      key={index}
      style={{
        position: "absolute",
        width: CELL_SIZE,
        height: CELL_SIZE,
        left: segment.x * CELL_SIZE,
        top: segment.y * CELL_SIZE,
        backgroundColor: "#00FFAA",
        borderRadius: 6,
        shadowColor: "#00FFAA",
        shadowOpacity: 1,
        shadowRadius: 10,
        elevation: 8,
      }}
    />
  ));
}
