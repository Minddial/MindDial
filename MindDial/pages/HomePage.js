import React, { useState } from "react";
import { View, Pressable, ScrollView } from "react-native";
import {
  Screen,
  Header,
  Card,
  Txt,
  Button,
  Ticket,
  Asset,
  Dialog,
  Badge,
} from "../components/ui/Primitives";
import BottomNav from "../components/ui/BottomNav";
import Emotion from "../components/ui/Emotion";
import { figma } from "../assets/figma";
import { useMindDial } from "../state/MindDialProvider";
import { localDate } from "../state/model.mjs";
import { getMood, samplePrompts } from "../data/moods";
import { LinearGradient } from "expo-linear-gradient";
export default function HomePage({ navigation }) {
  const { state, loadError } = useMindDial();
  const [selected, setSelected] = useState(localDate());
  const [notice, setNotice] = useState("");
  const entry = state.entries.find((e) => e.date === selected);
  const mood = entry ? getMood(entry.mood) : null;
  const start = new Date();
  start.setHours(12, 0, 0, 0);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    return d;
  });
  const footer = (
    <View>
      {!entry && (
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate("Shop")}
          style={{ marginHorizontal: 20, marginBottom: 10 }}
        >
          <LinearGradient
            colors={["#4AC8CF", "#9BE5DB"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              paddingHorizontal: 16,
              paddingVertical: 10,
              borderRadius: 12,
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
            }}
          >
            <Txt size={18} weight="semibold" color="white" style={{ flex: 1 }}>
              나를 위한 행운 문구 뽑기
            </Txt>
            <View
              style={{
                paddingHorizontal: 8,
                paddingVertical: 4,
                backgroundColor: "white",
                borderRadius: 8,
              }}
            >
              <Txt size={13} weight="bold" color="#0988B1">
                바로가기
              </Txt>
            </View>
          </LinearGradient>
        </Pressable>
      )}
      <BottomNav active="Home" navigation={navigation} />
    </View>
  );
  return (
    <Screen
      gradient={["#F8F8F7", "#DFF7FA", "#F8F8F7"]}
      header={
        <Header
          logo
          right={
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 12 }}
            >
              <Ticket
                count={state.tickets}
                onPress={() => navigation.navigate("Shop")}
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="알림"
                onPress={() => navigation.navigate("Notifications")}
                hitSlop={10}
              >
                <Asset source={figma["267:17565"].imgBell} />
              </Pressable>
            </View>
          }
        />
      }
      footer={footer}
      contentStyle={{ padding: 20, paddingTop: 10, gap: 24, paddingBottom: 24 }}
    >
      <Card style={{ paddingVertical: 20, gap: 12 }}>
        <Txt color="#888">{selected.replaceAll("-", ".")}</Txt>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          {entry && <Emotion mood={entry.mood} size={32} />}
          <Txt size={24} weight="bold" style={{ flex: 1 }}>
            {entry ? mood.adjective : "아직 기록하지 않았어요"}
          </Txt>
          {entry && <Badge>작성 완료</Badge>}
        </View>
        <View style={{ flexDirection: "row", marginTop: 6 }}>
          {week.map((date, i) => {
            const key = localDate(date);
            const checked = selected === key;
            return (
              <Pressable
                key={key}
                accessibilityRole="button"
                accessibilityLabel={date.getDate() + "일 기록"}
                accessibilityState={{ selected: checked }}
                onPress={() => setSelected(key)}
                style={{
                  flex: 1,
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 14,
                  height: 74,
                  borderRadius: 999,
                  backgroundColor: checked ? "#CFF8FE" : "transparent",
                }}
              >
                <Txt size={14} color="#8E8C87">
                  {["월", "화", "수", "목", "금", "토", "일"][i]}
                </Txt>
                <Txt
                  size={14}
                  weight={checked ? "bold" : "medium"}
                  color={checked ? "#145778" : "#111"}
                >
                  {date.getDate()}
                </Txt>
              </Pressable>
            );
          })}
        </View>
        {entry ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="기록 보기"
            onPress={() => setNotice(entry.text)}
            style={{
              padding: 14,
              borderRadius: 12,
              backgroundColor: "#F8F6F4",
              marginTop: 2,
            }}
          >
            <Txt color="#4B4B4B" numberOfLines={2}>
              {entry.text}
            </Txt>
          </Pressable>
        ) : (
          <Button
            compact
            title="감정 기록하기"
            onPress={() => navigation.navigate("Dial")}
            style={{ marginTop: 2, minHeight: 52 }}
          />
        )}
      </Card>
      {entry && !mood.positive && (
        <Card style={{ gap: 10 }}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Txt size={18} weight="semibold">
              오늘의 생각 벗어나기 팁!
            </Txt>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="미션 안내"
              onPress={() =>
                setNotice(
                  "작은 행동으로 잠시 생각을 환기해 보세요. 마음에 맞는 미션을 직접 선택할 수 있어요.",
                )
              }
            >
              <Asset
                source={figma["267:17604"].imgInformationCircleContained}
                width={24}
              />
            </Pressable>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 12 }}
          >
            <Pressable
              onPress={() =>
                navigation.navigate("Mission", { entryId: entry.id })
              }
              accessibilityRole="button"
              style={{
                width: 200,
                padding: 14,
                borderRadius: 12,
                backgroundColor: "#F8F6F4",
                gap: 8,
              }}
            >
              <View
                style={{ flexDirection: "row", gap: 6, alignItems: "center" }}
              >
                <Asset
                  source={figma["267:17604"].imgImage388073617}
                  width={24}
                  height={24}
                />
                <Txt weight="bold">미션</Txt>
              </View>
              <Txt size={14} color="#6D6D6D">
                시원한 물 한 컵 천천히 마시기
              </Txt>
            </Pressable>
            <Pressable
              onPress={() =>
                navigation.navigate("Storage", { tab: "capsules" })
              }
              accessibilityRole="button"
              style={{
                width: 200,
                padding: 14,
                borderRadius: 12,
                backgroundColor: "#F8F6F4",
                gap: 8,
              }}
            >
              <View
                style={{ flexDirection: "row", gap: 6, alignItems: "center" }}
              >
                <Asset
                  source={figma["267:17604"].imgImage388073614}
                  width={28}
                />
                <Txt weight="bold">타임캡슐</Txt>
              </View>
              <Txt size={14} color="#6D6D6D" numberOfLines={1}>
                {state.capsules[0]?.message || "행복했던 기억 다시 만나기"}
              </Txt>
            </Pressable>
          </ScrollView>
        </Card>
      )}
      <Card style={{ paddingTop: 16, paddingBottom: 0 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <Txt size={18} weight="semibold">
            이런 기록은 어때요?
          </Txt>
          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.navigate("Storage", { tab: "capsules" })}
          >
            <Txt size={14} color="#888">
              더보기
            </Txt>
          </Pressable>
        </View>
        {samplePrompts.map((prompt, i) => (
          <Pressable
            key={prompt.mood}
            accessibilityRole="button"
            onPress={() => {
              setNotice(
                "예시 기록이에요. " +
                  prompt.text +
                  "\n\n나에게도 이런 순간이 있었는지 떠올려 보세요.",
              );
            }}
            style={{
              flexDirection: "row",
              gap: 14,
              alignItems: "center",
              paddingVertical: 14,
              borderBottomWidth: i === 2 ? 0 : 1,
              borderBottomColor: "#F8F6F4",
            }}
          >
            <Emotion mood={prompt.mood} />
            <Txt size={18} weight="semibold" style={{ flex: 1 }}>
              {prompt.text}
            </Txt>
            <Asset
              source={figma["267:17565"].imgChevronS}
              style={{ transform: [{ rotate: "-90deg" }] }}
            />
          </Pressable>
        ))}
      </Card>
      {!!loadError && <Txt color="#D75454">{loadError}</Txt>}
      <Dialog
        visible={!!notice}
        title="마음 기록"
        description={notice}
        onClose={() => setNotice("")}
      />
    </Screen>
  );
}
