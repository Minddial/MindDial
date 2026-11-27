import React from "react";
import { View } from "react-native";
import { Field, Txt, Button } from "../ui/Primitives";
export const validId = (id) => /^[a-z0-9]{4,12}$/.test(id);
export default function IdField({
  value,
  onChangeText,
  onCheckDuplicate,
  isChecked,
  isAvailable,
  loading,
  disabled = false,
}) {
  const status = isChecked
    ? isAvailable
      ? "사용 가능한 아이디예요"
      : "이미 사용 중인 아이디예요"
    : "4~12자/영문 소문자(숫자 조합 가능)";
  return (
    <View style={{ gap: 6 }}>
      <Txt color="#4B4B4B">아이디</Txt>
      <View style={{ flexDirection: "row", gap: 6 }}>
        <Field
          placeholder="아이디 입력"
          value={value}
          onChangeText={onChangeText}
          maxLength={12}
          editable={!disabled}
          style={{ flex: 1 }}
          error={isChecked && !isAvailable}
        />
        <Button
          title="중복확인"
          disabled={!validId(value) || loading || disabled}
          loading={loading}
          onPress={onCheckDuplicate}
          style={{ width: 130, minHeight: 55 }}
        />
      </View>
      <Txt
        size={14}
        color={isChecked ? (isAvailable ? "#268C63" : "#D75454") : "#6D6D6D"}
      >
        {status}
      </Txt>
    </View>
  );
}
