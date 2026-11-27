import React, { useState } from "react";
import { View, Pressable } from "react-native";
import { Screen, Txt, Dialog } from "../components/ui/Primitives";
import LogoArea from "../components/login/LogoArea";
import LoginForm from "../components/login/LoginForm";
import LoginButton from "../components/login/LoginButton";
import KakaoLoginButton from "../components/login/KakaoLoginButton";
import SignUpLink from "../components/login/SignUpLink";
export default function LoginPage({ navigation }) {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [autoLogin, setAutoLogin] = useState(false);
  const [notice, setNotice] = useState("");
  return (
    <Screen
      background="white"
      keyboard
      contentStyle={{
        justifyContent: "center",
        paddingHorizontal: 20,
        paddingVertical: 32,
      }}
    >
      <View style={{ gap: 56 }}>
        <LogoArea />
        <View style={{ gap: 32 }}>
          <View style={{ gap: 18 }}>
            <LoginForm
              {...{ id, setId, password, setPassword, autoLogin, setAutoLogin }}
            />
            <View style={{ gap: 14 }}>
              <LoginButton
                disabled={!id.trim() || !password}
                onPress={() =>
                  setNotice(
                    "계정 로그인은 서버 연결 후 사용할 수 있어요. 화면 둘러보기에서 먼저 마음을 기록해 보세요.",
                  )
                }
              />
              <KakaoLoginButton
                onPress={() =>
                  setNotice(
                    "카카오 로그인 연결을 준비하고 있어요. 화면 둘러보기로 시작해 주세요.",
                  )
                }
              />
            </View>
          </View>
          <SignUpLink onPress={() => navigation.navigate("SignUp")} />
        </View>
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={() => navigation.replace("Main")}
        style={{ alignItems: "center", marginTop: 24, padding: 8 }}
      >
        <Txt size={14} color="#07ABD3" weight="semibold">
          화면 둘러보기
        </Txt>
      </Pressable>
      <Dialog
        visible={!!notice}
        onClose={() => setNotice("")}
        title="로그인 안내"
        description={notice}
        primary="둘러보기"
        secondary="닫기"
        onPrimary={() => {
          setNotice("");
          navigation.replace("Main");
        }}
      />
    </Screen>
  );
}
