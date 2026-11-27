import React, { useState } from "react";
import { View, TextInput, StyleSheet, Keyboard, Pressable } from "react-native";
import {
  Screen,
  Header,
  Footer,
  Button,
  Txt,
  Asset,
  Dialog,
  Field,
} from "../components/ui/Primitives";
import Emotion from "../components/ui/Emotion";
import { getMood } from "../data/moods";
import { figma } from "../assets/figma";
import { font } from "../theme/tokens";
import { useMindDial } from "../state/MindDialProvider";
import { localDate } from "../state/model.mjs";
export default function DiaryPage({ navigation, route }) {
  const mood = getMood(route.params?.mood);
  const { state, act } = useMindDial();
  const existing = state.entries.find((e) => e.date === localDate());
  const [text, setText] = useState(existing?.text || "");
  const [message, setMessage] = useState("");
  const [dialog, setDialog] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [entryId, setEntryId] = useState(null);
  const home = () =>
    navigation.reset({
      index: 0,
      routes: [{ name: "Main", params: { screen: "Home" } }],
    });
  async function save() {
    if (busy || !text.trim()) return;
    Keyboard.dismiss();
    setBusy(true);
    try {
      const next = await act({ type: "record", mood: mood.id, text });
      setEntryId(next.entries[0].id);
      setDialog(mood.positive ? "saved" : "release");
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  async function capsule() {
    if (!message.trim() || busy) return;
    setBusy(true);
    try {
      await act({ type: "capsule", entryId, message });
      setDialog("");
      home();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <Screen
      gradient={mood.gradient}
      keyboard
      header={
        <Header
          onBack={() => {
            if (text.trim() && text !== existing?.text) setDialog("leave");
            else navigation.goBack();
          }}
        />
      }
      footer={
        <Footer>
          <Button
            title={mood.positive ? "저장하기" : "생각 내려놓기"}
            disabled={!text.trim()}
            loading={busy}
            onPress={save}
          />
        </Footer>
      }
      contentStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
    >
      <View style={{ gap: 6 }}>
        <Txt size={26} weight="bold">
          오늘은 어떤
        </Txt>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <View
            style={{
              flexDirection: "row",
              gap: 6,
              paddingHorizontal: 14,
              paddingVertical: 6,
              backgroundColor: "rgba(255,255,255,.8)",
              borderRadius: 999,
              alignItems: "center",
            }}
          >
            <Emotion mood={mood.id} size={20} />
            <Txt weight="bold">{mood.adjective}</Txt>
          </View>
          <Txt size={26} weight="bold">
            일이 있나요?
          </Txt>
        </View>
        <Txt color="#6D6D6D">{mood.prompt}</Txt>
      </View>
      <View style={{ height: 283, marginTop: 20 }}>
        <Asset
          source={figma["267:17330"].imgPaper}
          width={370}
          height={291}
          style={{ position: "absolute", left: -4, top: -2, width: "102.2%" }}
        />
        <TextInput
          accessibilityLabel="오늘의 감정 기록"
          multiline
          value={text}
          onChangeText={(v) => setText([...v].slice(0, 200).join(""))}
          placeholder="예시) 오늘 아침에 산 커피가 맛있어서 기분이 너무 행복했어요!"
          placeholderTextColor="#888"
          textAlignVertical="top"
          style={{
            flex: 1,
            padding: 20,
            fontFamily: font.medium,
            fontSize: 17,
            lineHeight: 27.2,
            color: "#111",
            backgroundColor: "transparent",
            outlineStyle: "none",
          }}
        />
      </View>
      <Txt
        size={14}
        color="#6D6D6D"
        style={{ textAlign: "right", marginTop: 12 }}
      >
        {[...text].length}/200
      </Txt>
      <Dialog
        visible={dialog === "saved"}
        title="기록 완료!"
        description="오늘의 감정을 기록했어요. 이제 타임캡슐을 만들어 볼까요?"
        secondary="나중에"
        primary="만들기"
        onClose={home}
        onPrimary={() => setDialog("capsule")}
      />
      <Dialog
        visible={dialog === "capsule"}
        bottom
        title="우울할 나에게 한마디"
        description="즐거운 날을 잊지 말라는 의미로 적어보아요"
        primary="타임캡슐 묻기"
        onClose={() => setDialog("saved")}
        onPrimary={capsule}
        busy={busy}
      >
        <Field
          placeholder="내용을 입력해 주세요"
          value={message}
          onChangeText={(v) => setMessage([...v].slice(0, 20).join(""))}
        />
        <Txt size={14} color="#6D6D6D" style={{ textAlign: "right" }}>
          {[...message].length}/20
        </Txt>
      </Dialog>
      <Dialog
        visible={dialog === "release"}
        title="마음을 기록했어요"
        description="이 생각을 잠시 내려놓고, 나를 위한 작은 미션을 해볼까요?"
        primary="미션 시작하기"
        secondary="홈으로"
        onClose={home}
        onPrimary={() => {
          setDialog("");
          navigation.replace("Mission", { entryId });
        }}
      />
      <Dialog
        visible={dialog === "leave"}
        title="작성을 그만둘까요?"
        description="저장하지 않은 내용은 사라져요."
        primary="나가기"
        secondary="계속 작성"
        onClose={() => setDialog("")}
        onPrimary={() => navigation.goBack()}
      />
      <Dialog
        visible={!!error}
        title="저장 안내"
        description={error}
        onClose={() => setError("")}
      />
    </Screen>
  );
}
