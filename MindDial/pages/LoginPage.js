import React, { useEffect, useRef, useState } from "react";
import { View, Pressable } from "react-native";
import { Screen, Txt, Dialog } from "../components/ui/Primitives";
import LogoArea from "../components/login/LogoArea";
import LoginForm from "../components/login/LoginForm";
import LoginButton from "../components/login/LoginButton";
import KakaoLoginButton from "../components/login/KakaoLoginButton";
import SignUpLink from "../components/login/SignUpLink";
import { loginUser } from "../utils/authService";
export default function LoginPage({ navigation }) {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [autoLogin, setAutoLogin] = useState(false);
  const [notice, setNotice] = useState(null);
  const [loading, setLoading] = useState(false);
  const pending = useRef(false);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  async function handleLogin() {
    const loginId = id.trim();
    if (!loginId || !password || pending.current) return;
    pending.current = true;
    setLoading(true);
    try {
      const result = await loginUser(loginId, password);
      if (!mounted.current) return;
      if (result.success) {
        setNotice({
          title: "로그인 성공",
          description: `${loginId}님, 환영합니다!`,
          success: true,
        });
      } else {
        setNotice({
          title: "로그인 실패",
          description: result.message || "아이디와 비밀번호를 확인해 주세요.",
        });
      }
    } catch {
      if (mounted.current)
        setNotice({ title: "로그인 오류", description: "로그인 중 문제가 발생했어요. 다시 시도해 주세요." });
    } finally {
      pending.current = false;
      if (mounted.current) setLoading(false);
    }
  }

  function closeNotice() {
    const success = notice?.success;
    setNotice(null);
    if (success) navigation.replace("Main");
  }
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
              disabled={loading}
            />
            <View style={{ gap: 14 }}>
              <LoginButton
                disabled={!id.trim() || !password || loading}
                loading={loading}
                onPress={handleLogin}
              />
              <KakaoLoginButton
                onPress={() =>
                  setNotice({
                    title: "카카오 로그인 안내",
                    description: "카카오 로그인 연결을 준비하고 있어요. 아이디로 로그인하거나 화면 둘러보기로 시작해 주세요.",
                  })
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
        onClose={closeNotice}
        title={notice?.title || "로그인 안내"}
        description={notice?.description || ""}
        primary="확인"
      />
    </Screen>
  );
}
