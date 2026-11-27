import React from "react";
import { Pressable } from "react-native";
import { Asset, Txt } from "../ui/Primitives";
import { figma } from "../../assets/figma";
export default function KakaoLoginButton({ onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={{
        height: 54,
        borderRadius: 12,
        backgroundColor: "#FAE300",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Asset source={figma.login.imgKakao} width={36} />
      <Txt weight="semibold" color="#272523">
        카카오톡으로 로그인
      </Txt>
    </Pressable>
  );
}
