import React from "react";
import { View } from "react-native";
import { Asset, Txt } from "../ui/Primitives";
import { figma } from "../../assets/figma";
export default function LogoArea() {
  return (
    <View style={{ alignItems: "center", gap: 12 }}>
      <Asset source={figma.login.imgLogo} width={200} height={36} />
      <Txt size={17} color="#07ABD3">
        마음속 날씨를 맑게 환기하는 시간
      </Txt>
    </View>
  );
}
