import React from "react";
import { View } from "react-native";
import { Field, Txt } from "../ui/Primitives";
export const validPassword = (pw) =>
  pw.length >= 6 &&
  pw.length <= 20 &&
  [/[a-zA-Z]/, /[0-9]/, /[^a-zA-Z0-9]/].filter((re) => re.test(pw)).length >= 2;
export default function PasswordField({
  password,
  confirm,
  onChangePassword,
  onChangeConfirm,
  disabled = false,
}) {
  const mismatch = confirm.length > 0 && confirm !== password;
  const match =
    confirm.length > 0 && confirm === password && validPassword(password);
  return (
    <View style={{ gap: 6 }}>
      <Txt color="#4B4B4B">비밀번호</Txt>
      <View style={{ gap: 12 }}>
        <Field
          secure
          placeholder="비밀번호"
          value={password}
          onChangeText={onChangePassword}
          maxLength={20}
          editable={!disabled}
        />
        <Field
          secure
          placeholder="비밀번호 확인"
          value={confirm}
          onChangeText={onChangeConfirm}
          maxLength={20}
          editable={!disabled}
          error={mismatch}
        />
      </View>
      <Txt
        size={14}
        color={mismatch ? "#D75454" : match ? "#268C63" : "#6D6D6D"}
      >
        {mismatch
          ? "비밀번호가 일치하지 않아요"
          : match
            ? "비밀번호가 일치해요"
            : "6~20자/영문,숫자,특수문자 중 2가지 이상 조합"}
      </Txt>
    </View>
  );
}
