import React, { useState } from "react";
import { View, Pressable, Share } from "react-native";
import {
  Screen,
  Header,
  Ticket,
  Card,
  Txt,
  Button,
  Dialog,
} from "../components/ui/Primitives";
import BottomNav from "../components/ui/BottomNav";
import { useMindDial } from "../state/MindDialProvider";
export default function ProfilePage({ navigation }) {
  const { state } = useMindDial();
  const [error, setError] = useState("");
  const count = state.entries.length;
  const title = count ? "성장하는 새싹" : "마음을 알아가는 시작";
  const report = count
    ? "지금까지 " +
      count +
      "일의 마음을 기록하고 " +
      state.capsules.length +
      "개의 타임캡슐을 담았어요. 나를 돌아보는 시간을 가진 당신, 정말 잘했어요!"
    : "오늘의 감정을 기록하면 나만의 마음 리포트가 쌓여요. 작은 순간부터 천천히 남겨보세요.";
  async function share() {
    try {
      await Share.share({
        message: "마인드 다이얼 · " + title + "\n" + report,
      });
    } catch {
      setError("공유를 시작하지 못했어요. 잠시 후 다시 시도해 주세요.");
    }
  }
  return (
    <Screen
      header={
        <Header
          title="내 정보"
          right={
            <Ticket
              count={state.tickets}
              onPress={() => navigation.navigate("Shop")}
            />
          }
        />
      }
      footer={<BottomNav active="Profile" navigation={navigation} />}
      contentStyle={{ padding: 20, paddingTop: 10, gap: 24 }}
    >
      <Card style={{ gap: 18 }}>
        <View style={{ gap: 12 }}>
          <View style={{ gap: 4 }}>
            <Txt weight="semibold" color="#888">
              나의 감정은?
            </Txt>
            <Txt size={26} weight="bold">
              {title}
            </Txt>
          </View>
          <View
            style={{
              backgroundColor: "#F8F6F4",
              padding: 14,
              borderRadius: 16,
            }}
          >
            <Txt size={15} color="#4B4B4B">
              {report}
            </Txt>
          </View>
        </View>
        <Button
          compact
          title="내 리포트 자랑하기"
          onPress={share}
          style={{ minHeight: 52 }}
        />
      </Card>
      <Pressable
        accessibilityRole="button"
        onPress={() =>
          navigation
            .getParent()
            .reset({ index: 0, routes: [{ name: "Login" }] })
        }
        style={{ alignSelf: "center", padding: 8 }}
      >
        <Txt size={14} color="#888">
          둘러보기 종료
        </Txt>
      </Pressable>
      <Dialog
        visible={!!error}
        title="공유 안내"
        description={error}
        onClose={() => setError("")}
      />
    </Screen>
  );
}
