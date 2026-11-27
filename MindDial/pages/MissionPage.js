import React, { useState } from "react";
import { View, ScrollView, Pressable, useWindowDimensions } from "react-native";
import {
  Screen,
  Header,
  Footer,
  Button,
  Txt,
  Asset,
  Badge,
  Field,
  Dialog,
} from "../components/ui/Primitives";
import { useMindDial } from "../state/MindDialProvider";
import { figma } from "../assets/figma";
import { localDate } from "../state/model.mjs";
export default function MissionPage({ navigation, route }) {
  const { state, act } = useMindDial();
  const [index, setIndex] = useState(0);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const { width: w } = useWindowDimensions();
  const width = Math.min(w, 402);
  const cardWidth = width - 80;
  const capsule = state.capsules[0];
  const entry = state.entries.find((e) => e.id === route.params?.entryId);
  const completed = state.completedMissions.includes(entry?.id);
  const missions = capsule ? ["capsule", "water"] : ["water", "write"];
  const writing = missions[index] === "write";
  async function complete() {
    if (busy) return;
    setBusy(true);
    try {
      await act({ type: "mission", entryId: entry?.id });
      setDone(true);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  const home = () =>
    navigation.reset({
      index: 0,
      routes: [{ name: "Main", params: { screen: "Home" } }],
    });
  return (
    <Screen
      gradient={["#F8F8F7", "#DFF7FA", "#F8F8F7"]}
      header={<Header onBack={() => navigation.goBack()} />}
      footer={
        <Footer>
          <Button
            title={completed ? "완료한 미션이에요" : "미션 완료하기"}
            disabled={completed || (writing && !note.trim())}
            loading={busy}
            onPress={complete}
          />
        </Footer>
      }
      contentStyle={{ paddingTop: 0, paddingBottom: 20 }}
    >
      <View style={{ paddingHorizontal: 20, gap: 6 }}>
        <Txt size={26} weight="bold">
          소각 완료!{"\n"}이 생각에서 잠시 벗어나볼까요?
        </Txt>
        <Txt color="#6D6D6D">행복했던 기억으로 마음의 방향을 바꿔요</Txt>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={cardWidth + 20}
        onMomentumScrollEnd={(e) =>
          setIndex(
            Math.min(
              1,
              Math.round(e.nativeEvent.contentOffset.x / (cardWidth + 20)),
            ),
          )
        }
        contentContainerStyle={{
          paddingLeft: 40,
          paddingRight: 20,
          paddingTop: 54,
          gap: 20,
        }}
      >
        {missions.map((kind) => (
          <View
            key={kind}
            style={{
              width: cardWidth,
              height: 354,
              borderRadius: 16,
              backgroundColor: "white",
              padding: 20,
              alignItems: "center",
            }}
          >
            <Badge blue={kind !== "capsule"}>
              {kind === "capsule"
                ? "타임캡슐 도착"
                : kind === "water"
                  ? "기분 전환 미션"
                  : "생각 정리 미션"}
            </Badge>
            {kind === "capsule" ? (
              <View
                style={{
                  alignItems: "center",
                  gap: 8,
                  marginTop: 18,
                  width: "100%",
                }}
              >
                <Txt size={22} weight="bold" style={{ textAlign: "center" }}>
                  {capsule.message}
                </Txt>
                <Txt
                  size={15}
                  color="#888"
                  style={{ textAlign: "center" }}
                  numberOfLines={2}
                >
                  {capsule.text}
                </Txt>
                <Asset
                  source={figma["293:13227"].imgTypeOpenGachaCalmness}
                  width={132}
                  height={132}
                />
                <Txt size={13} color="#B0B0B0">
                  {localDate(capsule.createdAt).replaceAll("-", ".")} 작성
                </Txt>
              </View>
            ) : (
              <View
                style={{
                  flex: 1,
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  width: "100%",
                }}
              >
                <Txt size={22} weight="bold" style={{ textAlign: "center" }}>
                  {kind === "water"
                    ? "시원한 물 한 컵 천천히 마시기"
                    : "나를 비난하는 말 대신\n사실만 적어보기"}
                </Txt>
                {kind === "water" ? (
                  <Txt size={15} color="#888" style={{ textAlign: "center" }}>
                    방금의 작은 행동이 감정이 올라올 때{"\n"}나를 진정시키는
                    연습이 된답니다
                  </Txt>
                ) : (
                  <View style={{ width: "100%", gap: 8, marginTop: 16 }}>
                    <Field
                      placeholder="내용을 작성해 주세요"
                      value={note}
                      onChangeText={(v) =>
                        setNote([...v].slice(0, 20).join(""))
                      }
                    />
                    <Txt size={14} color="#888" style={{ textAlign: "right" }}>
                      {[...note].length}/20
                    </Txt>
                  </View>
                )}
              </View>
            )}
          </View>
        ))}
      </ScrollView>
      <View
        style={{
          flexDirection: "row",
          gap: 10,
          justifyContent: "center",
          marginTop: 32,
        }}
      >
        {missions.map((_, i) => (
          <View
            key={i}
            style={{
              height: 10,
              width: 10,
              borderRadius: 5,
              backgroundColor: i === index ? "#1AC6EC" : "#D1D1D1",
            }}
          />
        ))}
      </View>
      <Dialog
        visible={done}
        title="미션을 완료했어요!"
        description="힘든 생각을 적고 지나온 당신에게 작은 선물을 준비했어요. 뽑기 상점에서 열어볼까요?"
        primary="뽑기상점 가기"
        secondary="홈으로"
        onClose={home}
        onPrimary={() =>
          navigation.reset({
            index: 0,
            routes: [{ name: "Main", params: { screen: "Shop" } }],
          })
        }
      />
      <Dialog
        visible={!!error}
        title="미션 안내"
        description={error}
        onClose={() => setError("")}
      />
    </Screen>
  );
}
