import React, { useEffect, useRef, useState } from "react";
import { View } from "react-native";
import { Screen, Header, Footer, Dialog } from "../components/ui/Primitives";
import IdField, { validId } from "../components/signup/IdField";
import PasswordField, { validPassword } from "../components/signup/PasswordField";
import SubmitButton from "../components/signup/SubmitButton";
import { checkIdAvailable, signUpUser } from "../utils/signUpService";

export default function SignUpPage({ navigation }) {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [checkedId, setCheckedId] = useState(null);
  const [available, setAvailable] = useState(null);
  const [checking, setChecking] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState(null);
  const requestVersion = useRef(0);
  const checkingRef = useRef(false);
  const submittingRef = useRef(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      requestVersion.current += 1;
    };
  }, []);

  function handleIdChange(value) {
    setId(value);
    setCheckedId(null);
    setAvailable(null);
    // A response for the previous ID must never validate the newly typed ID.
    requestVersion.current += 1;
    checkingRef.current = false;
    setChecking(false);
  }

  async function handleCheckDuplicate() {
    if (!validId(id) || checkingRef.current || submittingRef.current) return;
    const request = ++requestVersion.current;
    const checkedValue = id;
    checkingRef.current = true;
    setChecking(true);
    setCheckedId(null);
    setAvailable(null);
    try {
      const result = await checkIdAvailable(checkedValue);
      if (!mounted.current || request !== requestVersion.current) return;
      setCheckedId(checkedValue);
      setAvailable(result === true);
    } catch {
      if (mounted.current && request === requestVersion.current)
        setNotice({ title: "중복확인 오류", description: "중복확인 중 문제가 발생했어요. 다시 시도해 주세요." });
    } finally {
      if (mounted.current && request === requestVersion.current) {
        checkingRef.current = false;
        setChecking(false);
      }
    }
  }

  const valid = validId(id) && checkedId === id && available === true &&
    validPassword(password) && password === confirm;

  async function handleSubmit() {
    if (!valid || checkingRef.current || submittingRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);
    try {
      await signUpUser(id, password);
      if (mounted.current)
        setNotice({ title: "회원가입 완료", description: `${id}님, 환영합니다! 로그인해 주세요.`, complete: true });
    } catch {
      if (mounted.current)
        setNotice({ title: "회원가입 오류", description: "회원가입 중 문제가 발생했어요. 다시 시도해 주세요." });
    } finally {
      submittingRef.current = false;
      if (mounted.current) setSubmitting(false);
    }
  }

  function closeNotice() {
    const complete = notice?.complete;
    setNotice(null);
    if (complete) navigation.navigate("Login");
  }

  return (
    <Screen
      background="white"
      keyboard
      header={<Header title="회원가입" onBack={() => navigation.goBack()} />}
      contentStyle={{ paddingHorizontal: 20, paddingTop: 10 }}
      footer={
        <Footer>
          <SubmitButton enabled={valid && !checking && !submitting} loading={submitting} onPress={handleSubmit} />
        </Footer>
      }
    >
      <View style={{ gap: 32 }}>
        <IdField
          value={id}
          onChangeText={handleIdChange}
          onCheckDuplicate={handleCheckDuplicate}
          isChecked={checkedId === id}
          isAvailable={available}
          loading={checking}
          disabled={submitting}
        />
        <PasswordField
          password={password}
          confirm={confirm}
          onChangePassword={setPassword}
          onChangeConfirm={setConfirm}
          disabled={submitting}
        />
      </View>
      <Dialog
        visible={!!notice}
        onClose={closeNotice}
        title={notice?.title || "회원가입 안내"}
        description={notice?.description || ""}
        primary="확인"
      />
    </Screen>
  );
}
