import React, { useState, useRef, useEffect } from "react";
import { View, Animated, Easing } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  Screen,
  Header,
  Ticket,
  Card,
  Txt,
  Button,
  Badge,
  Dialog,
  Asset,
  Footer,
} from "../components/ui/Primitives";
import BottomNav from "../components/ui/BottomNav";
import Emotion from "../components/ui/Emotion";
import { useMindDial } from "../state/MindDialProvider";
import { fortuneMessages } from "../data/moods";
import { figma } from "../assets/figma";
export default function ShopPage({ navigation }) {
  const { state, act } = useMindDial();
  const [busy, setBusy] = useState(false);
  const [reward, setReward] = useState(null);
  const [error, setError] = useState("");
  const lock = useRef(false);
  const scale = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!busy) return;
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.08,
          duration: 350,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 350,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [busy, scale]);
  async function draw(kind) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    try {
      const next = await act({
        type: "draw",
        kind,
        index: Math.floor(Math.random() * (kind === "sticker" ? 6 : 3)),
        id: String(Date.now()),
      });
      setReward(next.lastDraw);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
      lock.current = false;
    }
  }
  return (
    <Screen
      header={
        <Header
          title="뽑기 상점"
          right={
            <Ticket
              count={state.tickets}
              onPress={() =>
                setError(
                  "감정을 기록하면 하루 1장, 미션을 완료하면 1장을 받을 수 있어요.",
                )
              }
            />
          }
        />
      }
      footer={<BottomNav active="Shop" navigation={navigation} />}
      contentStyle={{ padding: 20, paddingTop: 10, gap: 24 }}
    >
      <Card style={{ gap: 20 }}>
        <View style={{ gap: 8 }}>
          <View
            style={{
              alignSelf: "flex-start",
              padding: 8,
              paddingVertical: 5,
              borderRadius: 8,
              backgroundColor: "#F0F0F0",
            }}
          >
            <Txt size={13} weight="bold" color="#999">
              일반 뽑기
            </Txt>
          </View>
          <View style={{ gap: 2 }}>
            <Txt size={24} weight="bold">
              스티커 가챠 뽑기
            </Txt>
            <Txt size={15} color="#5A5A5A">
              나만의 문구를 꾸밀 귀여운 스티커를 뽑아요.
            </Txt>
          </View>
        </View>
        <Button
          title="티켓 1장 사용하기"
          onPress={() => draw("sticker")}
          loading={busy}
        />
      </Card>
      <LinearGradient
        colors={["#4AC8CF", "#9BE5DB"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ padding: 16, borderRadius: 20, gap: 20 }}
      >
        <View style={{ gap: 8 }}>
          <View
            style={{
              alignSelf: "flex-start",
              padding: 8,
              paddingVertical: 5,
              borderRadius: 8,
              backgroundColor: "#A6E9EC",
            }}
          >
            <Txt size={13} weight="bold" color="#1599B5">
              고급 뽑기
            </Txt>
          </View>
          <View style={{ gap: 2 }}>
            <Txt size={24} weight="bold" color="white">
              캔버스 가챠 뽑기
            </Txt>
            <Txt size={15} color="white">
              배경과 위로 문구가 적힌 한정판 캔버스를 획득하세요!
            </Txt>
          </View>
        </View>
        <Button
          title="티켓 3장 사용하기"
          light
          onPress={() => draw("canvas")}
          loading={busy}
        />
      </LinearGradient>
      <Dialog
        visible={!!reward}
        title={
          reward?.kind === "sticker"
            ? "귀여운 스티커를 뽑았어요"
            : "한정판 캔버스를 획득했어요"
        }
        description={
          reward?.kind === "sticker"
            ? "나만의 문구를 예쁘게 꾸며볼까요?"
            : fortuneMessages[reward?.index || 0]
        }
        primary="보관함에서 보기"
        secondary="닫기"
        onClose={() => setReward(null)}
        onPrimary={() => {
          const kind = reward.kind;
          setReward(null);
          navigation.navigate(kind === "sticker" ? "Items" : "Storage", {
            tab: kind === "sticker" ? "stickers" : "fortunes",
          });
        }}
      >
        <View style={{ alignItems: "center", padding: 24 }}>
          {reward?.kind === "sticker" ? (
            <Emotion
              mood={
                ["expectation", "joy", "calm", "anger", "anxiety", "sad"][
                  reward?.index || 0
                ]
              }
              size={96}
            />
          ) : (
            <Asset
              source={figma["293:13227"].imgTypeOpenGachaCalmness}
              width={132}
              height={132}
            />
          )}
        </View>
      </Dialog>
      <Dialog
        visible={!!error}
        title="티켓 안내"
        description={error}
        onClose={() => setError("")}
      />
    </Screen>
  );
}
