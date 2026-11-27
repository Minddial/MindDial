import React, { useState } from "react";
import { View } from "react-native";
import { Screen, Header, Footer, Dialog } from "../components/ui/Primitives";
import IdField, { validId } from "../components/signup/IdField";
import PasswordField, {
  validPassword,
} from "../components/signup/PasswordField";
import SubmitButton from "../components/signup/SubmitButton";
export default function SignUpPage({ navigation }) {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [notice, setNotice] = useState(false);
  // Availability and account creation intentionally require an authenticated backend.
  const valid = validId(id) && validPassword(password) && password === confirm;
  return (
    <Screen
      background="white"
      keyboard
      header={<Header title="회원가입" onBack={() => navigation.goBack()} />}
      contentStyle={{ paddingHorizontal: 20, paddingTop: 10 }}
      footer={
        <Footer>
          <SubmitButton enabled={valid} onPress={() => setNotice(true)} />
        </Footer>
      }
    >
      <View style={{ gap: 32 }}>
        <IdField
          value={id}
          onChangeText={setId}
          onCheckDuplicate={() => setNotice(true)}
          isChecked={false}
        />
        <PasswordField
          {...{
            password,
            confirm,
            onChangePassword: setPassword,
            onChangeConfirm: setConfirm,
          }}
        />
      </View>
      <Dialog
        visible={notice}
        onClose={() => setNotice(false)}
        title="회원가입 안내"
        description="아이디 중복확인과 계정 생성은 서버 연결 후 사용할 수 있어요. 지금은 화면 둘러보기로 앱을 체험할 수 있어요."
        primary="둘러보기"
        secondary="닫기"
        onPrimary={() => {
          setNotice(false);
          navigation.replace("Main");
        }}
      />
    </Screen>
  );
}
