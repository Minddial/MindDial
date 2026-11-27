import React from "react";
import { View } from "react-native";
import { Asset } from "./Primitives";
import { figma } from "../../assets/figma";
const a = figma["267:18070"];
// Positions below reproduce Figma image-fill crops; original image files are unmodified.
export default function Emotion({ mood = "expectation", size = 40, style }) {
  const s = size / 40;
  let source, rect;
  if (mood === "expectation") {
    source = a.imgImage388073554;
    rect = { left: -0.7, top: 3.5, width: 41.4, height: 33.1 };
  } else if (mood === "joy") {
    source = a.imgImage388073551;
    rect = { left: -0.52, top: -1, width: 42, height: 42 };
  } else if (mood === "calm") {
    source = a.imgImage388073555;
    rect = { left: 0.4, top: 0.5, width: 39.1, height: 39.1 };
  } else if (mood === "anger") {
    source = a.imgImage388073560;
    rect = { left: -133.5, top: -92.72, width: 176.93, height: 176.93 };
  } else {
    source = a.imgImage388073545;
    rect = { left: -123.52, top: -7.89, width: 167.68, height: 167.68 };
  }
  return (
    <View style={[{ width: size, height: size, overflow: "hidden" }, style]}>
      <Asset
        source={source}
        width={rect.width * s}
        height={rect.height * s}
        style={{ position: "absolute", left: rect.left * s, top: rect.top * s }}
      />
    </View>
  );
}
