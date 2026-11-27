import React, { useState } from "react";
import { View, Pressable } from "react-native";
import {
  Screen,
  Header,
  Ticket,
  Segments,
  Txt,
  Empty,
  Asset,
  Footer,
  Button,
  Dialog,
} from "../components/ui/Primitives";
import Emotion from "../components/ui/Emotion";
import { useMindDial } from "../state/MindDialProvider";
import { fortuneMessages } from "../data/moods";
import { figma } from "../assets/figma";
const names = [
  "귀여운 무지개",
  "맑은 햇님",
  "평온한 햇님",
  "반짝반짝 번개",
  "먹구름",
  "소나기",
  "잠김",
  "잠김",
  "잠김",
];
export default function ItemsPage({ navigation, route }) {
  const { state } = useMindDial();
  const [tab, setTab] = useState(route.params?.tab || "canvas");
  const [notice, setNotice] = useState("");
  return (
    <Screen
      header={
        <Header
          title="아이템 보관함"
          onBack={() => navigation.goBack()}
          right={
            <Ticket
              count={state.tickets}
              onPress={() => navigation.navigate("Main", { screen: "Shop" })}
            />
          }
        />
      }
      footer={
        <Footer>
          <Button
            title="뽑기상점 가기"
            onPress={() => navigation.navigate("Main", { screen: "Shop" })}
          />
        </Footer>
      }
      contentStyle={{ padding: 20, paddingTop: 10, gap: 24 }}
    >
      <Segments
        value={tab}
        onChange={setTab}
        items={[
          { label: "캔버스", value: "canvas" },
          { label: "스티커", value: "stickers" },
        ]}
      />
      {tab === "canvas" ? (
        state.fortunes.length ? (
          <View style={{ flexDirection: "row", gap: 20, flexWrap: "wrap" }}>
            {state.fortunes.map((f) => (
              <Pressable
                key={f.id}
                onPress={() => setNotice(fortuneMessages[f.index])}
                accessibilityRole="button"
                style={{
                  width: "46%",
                  minHeight: 200,
                  padding: 20,
                  backgroundColor: "white",
                  borderRadius: 16,
                  justifyContent: "center",
                }}
              >
                <Txt size={15} style={{ textAlign: "center" }}>
                  {fortuneMessages[f.index]}
                </Txt>
              </Pressable>
            ))}
          </View>
        ) : (
          <Empty
            title="아직 보관한 캔버스가 없어요"
            description="뽑기 상점에서 나만의 캔버스를 만나보세요."
          />
        )
      ) : (
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 20,
            rowGap: 28,
          }}
        >
          {names.map((name, i) => {
            const owned = state.stickers.includes(i);
            return (
              <Pressable
                key={i}
                accessibilityRole="button"
                accessibilityLabel={owned ? name : name + " 잠김"}
                onPress={() =>
                  setNotice(
                    owned
                      ? name + " 스티커를 보관하고 있어요."
                      : "아직 얻지 못한 스티커예요. 뽑기 상점에서 만나보세요.",
                  )
                }
                style={{ width: "29.5%", gap: 10, alignItems: "center" }}
              >
                <View
                  style={{
                    width: "100%",
                    aspectRatio: 1,
                    borderRadius: 20,
                    backgroundColor: owned ? "white" : "#EBEBE9",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {owned ? (
                    <Emotion
                      mood={
                        [
                          "expectation",
                          "joy",
                          "calm",
                          "anger",
                          "anxiety",
                          "sad",
                        ][i]
                      }
                      size={64}
                    />
                  ) : (
                    <Asset
                      source={figma["267:17848"].imgGroup1437255395}
                      width={34.6957}
                      height={42}
                    />
                  )}
                </View>
                <Txt color="#6D6D6D" size={15}>
                  {owned ? name : "잠김"}
                </Txt>
              </Pressable>
            );
          })}
        </View>
      )}
      <Dialog
        visible={!!notice}
        title="아이템 보관함"
        description={notice}
        onClose={() => setNotice("")}
      />
    </Screen>
  );
}
