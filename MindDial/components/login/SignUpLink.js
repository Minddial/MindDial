import React from "react";
import { Pressable } from "react-native";
import { Txt } from "../ui/Primitives";
export default function SignUpLink({ onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={{ alignItems: "center" }}
    >
      <Txt size={15} weight="semibold" color="#6D6D6D">
        이메일로 회원가입
      </Txt>
    </Pressable>
  );
}
