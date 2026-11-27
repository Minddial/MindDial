import React from "react";
import { Button } from "../ui/Primitives";
export default function SubmitButton({ enabled, onPress, loading }) {
  return (
    <Button
      title="회원가입"
      disabled={!enabled}
      onPress={onPress}
      loading={loading}
    />
  );
}
