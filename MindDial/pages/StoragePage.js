import React, { useState, useEffect } from "react";
import { View, Pressable } from "react-native";
import {
  Screen,
  Header,
  Ticket,
  Segments,
  Txt,
  Empty,
  Asset,
  Dialog,
} from "../components/ui/Primitives";
import BottomNav from "../components/ui/BottomNav";
import Emotion from "../components/ui/Emotion";
import { useMindDial } from "../state/MindDialProvider";
import { fortuneMessages } from "../data/moods";
import { figma } from "../assets/figma";
import { localDate } from "../state/model.mjs";
export default function StoragePage({ navigation, route }) {
  const { state, act } = useMindDial();
  const [tab, setTab] = useState(route.params?.tab || "fortunes");
  const [oldest, setOldest] = useState(false);
  const [capsule, setCapsule] = useState(null);
  const [selectedFortune, setSelectedFortune] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    if (route.params?.tab) setTab(route.params.tab);
  }, [route.params?.tab]);
  const capsules = [...state.capsules].sort((a, b) =>
    oldest ? a.createdAt - b.createdAt : b.createdAt - a.createdAt,
  );
  async function open(c) {
    setCapsule(c);
    try {
      await act({ type: "openCapsule", capsuleId: c.id });
    } catch (e) {
      setError(e.message);
    }
  }
  const grid = (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="아이템 보관함"
      onPress={() => navigation.navigate("Items")}
      style={{
        height: 32,
        width: 28,
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 2,
        alignContent: "center",
      }}
    >
      {[0, 1, 2, 3].map((i) => (
        <View
          key={i}
          style={{ width: 8, height: 8, backgroundColor: "#B0B0B0" }}
        />
      ))}
    </Pressable>
  );
  return (
    <Screen
      header={
        <Header
          title="마음 보관함"
          right={
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 12 }}
            >
              <Ticket
                count={state.tickets}
                onPress={() => navigation.navigate("Shop")}
              />
              {grid}
            </View>
          }
        />
      }
      footer={<BottomNav active="Storage" navigation={navigation} />}
      contentStyle={{ padding: 20, paddingTop: 10, gap: 24 }}
    >
      <Segments
        value={tab}
        onChange={setTab}
        items={[
          { value: "fortunes", label: "행운 문구" },
          { value: "capsules", label: "타임캡슐" },
        ]}
      />
      {tab === "fortunes" ? (
        state.fortunes.length ? (
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 20 }}>
            {state.fortunes.map((f, i) => (
              <Pressable
                key={f.id}
                accessibilityRole="button"
                onPress={() => setSelectedFortune(f)}
                style={{
                  width: "46%",
                  minHeight: 200,
                  backgroundColor: "white",
                  borderRadius: 16,
                  padding: 16,
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                }}
              >
                <Emotion mood={["calm", "joy", "expectation"][f.index]} />
                <Txt size={15} style={{ textAlign: "center" }}>
                  {fortuneMessages[f.index]}
                </Txt>
              </Pressable>
            ))}
          </View>
        ) : (
          <Empty
            title="아직 보관한 행운 문구가 없어요"
            description="나를 위한 다정한 문구를 뽑아보세요."
            action={() => navigation.navigate("Shop")}
            label="뽑기상점 가기"
          />
        )
      ) : (
        <View style={{ flex: 1 }}>
          {capsules.length ? (
            <>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <Txt size={14} color="#999">
                  미개봉 캡슐{" "}
                  <Txt color="#07ABD3" weight="bold">
                    {capsules.filter((c) => !c.openedAt).length}개
                  </Txt>
                </Txt>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="타임캡슐 정렬 변경"
                  onPress={() => setOldest((v) => !v)}
                  style={{ flexDirection: "row", gap: 5, alignItems: "center" }}
                >
                  <Txt size={14} color="#999">
                    {oldest ? "오래된순" : "최신순"}
                  </Txt>
                  <Asset source={figma["267:17770"].imgMenu05} width={16} />
                </Pressable>
              </View>
              <View style={{ gap: 12 }}>
                {capsules.map((c) => (
                  <Pressable
                    key={c.id}
                    accessibilityRole="button"
                    onPress={() => open(c)}
                    style={{
                      backgroundColor: "white",
                      borderRadius: 12,
                      padding: 16,
                      flexDirection: "row",
                      gap: 14,
                      alignItems: "center",
                    }}
                  >
                    <Emotion mood={c.mood} />
                    <View style={{ flex: 1, gap: 2 }}>
                      <Txt size={18} weight="semibold" numberOfLines={1}>
                        {c.message}
                      </Txt>
                      <Txt size={14} color="#999">
                        {localDate(c.createdAt).replaceAll("-", ".")}
                      </Txt>
                    </View>
                    <Asset
                      source={figma["267:17770"].imgChevronS}
                      style={{ transform: [{ rotate: "-90deg" }] }}
                    />
                  </Pressable>
                ))}
              </View>
            </>
          ) : (
            <Empty
              title="아직 묻어둔 타임캡슐이 없어요"
              description="좋았던 순간을 기록하고 미래의 나에게 한마디를 남겨보세요."
              action={() => navigation.navigate("Dial")}
              label="감정 기록하기"
            />
          )}
        </View>
      )}
      <Dialog
        visible={!!capsule}
        title={capsule?.message}
        description={capsule?.text}
        onClose={() => setCapsule(null)}
      >
        <View style={{ alignItems: "center", padding: 12 }}>
          <Emotion mood={capsule?.mood} size={64} />
          <Txt size={13} color="#999" style={{ marginTop: 12 }}>
            {capsule
              ? localDate(capsule.createdAt).replaceAll("-", ".") + " 작성"
              : ""}
          </Txt>
        </View>
      </Dialog>
      <Dialog
        visible={!!selectedFortune}
        title="나를 위한 행운 문구"
        description={fortuneMessages[selectedFortune?.index || 0]}
        onClose={() => setSelectedFortune(null)}
      />
      <Dialog
        visible={!!error}
        title="보관함 안내"
        description={error}
        onClose={() => setError("")}
      />
    </Screen>
  );
}
