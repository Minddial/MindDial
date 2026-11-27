import React from "react";
import { View, Pressable } from "react-native";
import { Field, Txt, Asset } from "../ui/Primitives";
import { figma } from "../../assets/figma";
export default function LoginForm({
  id,
  setId,
  password,
  setPassword,
  autoLogin,
  setAutoLogin,
  disabled = false,
}) {
  return (
    <View style={{ gap: 12 }}>
      <Field
        value={id}
        onChangeText={setId}
        placeholder="아이디 입력"
        autoComplete="username"
        editable={!disabled}
      />
      <Field
        value={password}
        onChangeText={setPassword}
        placeholder="비밀번호 입력"
        secure
        autoComplete="current-password"
        editable={!disabled}
      />
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: autoLogin }}
        accessibilityLabel="자동 로그인"
        disabled={disabled}
        onPress={() => setAutoLogin(!autoLogin)}
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: 10,
          minHeight: 24,
        }}
      >
        {autoLogin ? (
          <View
            style={{
              height: 20,
              width: 20,
              backgroundColor: "#1AC6EC",
              borderRadius: 4,
              alignItems: "center",
            }}
          >
            <Txt size={14} color="white" weight="bold">
              ✓
            </Txt>
          </View>
        ) : (
          <Asset source={figma.login.imgStateCheckDisable} width={20} />
        )}
        <Txt weight="semibold" color="#3F3F3F">
          자동 로그인
        </Txt>
      </Pressable>
    </View>
  );
}
