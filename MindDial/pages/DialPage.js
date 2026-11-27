import React, { useState, useRef } from "react";
import {
  View,
  Pressable,
  PanResponder,
  useWindowDimensions,
  Animated,
} from "react-native";
import {
  Screen,
  Txt,
  Asset,
  Footer,
  Button,
} from "../components/ui/Primitives";
import Emotion from "../components/ui/Emotion";
import { figma } from "../assets/figma";
import { moods } from "../data/moods";
export default function DialPage({ navigation, route }) {
  const [index, setIndex] = useState(
    Math.max(
      0,
      moods.findIndex((m) => m.id === route.params?.mood),
    ),
  );
  const [bodyHeight, setBodyHeight] = useState(709);
  const current = moods[index];
  const indexRef = useRef(index);
  indexRef.current = index;
  const shift = (delta) =>
    setIndex((i) => (i + delta + moods.length) % moods.length);
  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > 12 && Math.abs(g.dx) > Math.abs(g.dy),
      onPanResponderRelease: (_, g) => {
        if (Math.abs(g.dx) > 25) shift(g.dx < 0 ? 1 : -1);
      },
    }),
  ).current;
  const { width: windowWidth } = useWindowDimensions();
  const width = Math.min(windowWidth, 402);
  const a = figma["267:18070"];
  const vertical = Math.min(1, bodyHeight / 709);
  return (
    <Screen
      background="white"
      scroll={false}
      footer={
        <Footer>
          <Button
            title="다음"
            onPress={() => navigation.navigate("Diary", { mood: current.id })}
          />
        </Footer>
      }
    >
      <View
        style={{ flex: 1, overflow: "hidden" }}
        onLayout={(e) => setBodyHeight(e.nativeEvent.layout.height)}
        {...pan.panHandlers}
      >
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            left: (width - 501) / 2,
            top: 466 * vertical,
          }}
        >
          <Asset source={a.imgEllipse3813} width={501} height={504} />
        </View>
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            left: (width - 437) / 2,
            top: 498 * vertical,
          }}
        >
          <Asset source={a.imgEllipse3815} width={437} height={440} />
        </View>
        <View
          style={{
            position: "absolute",
            top: 120 * vertical,
            left: 20,
            right: 20,
            alignItems: "center",
            gap: 8,
          }}
        >
          <Txt size={22} weight="bold" style={{ textAlign: "center" }}>
            오늘 하루,{"\n"}어떤 감정에 가까웠나요?
          </Txt>
          <Txt color="#888" style={{ textAlign: "center" }}>
            가장 어울리는 마음의 날씨를 골라주세요
          </Txt>
        </View>
        {[-2, -1, 0, 1, 2].map((offset) => {
          const mood = moods[(index + offset + 6) % 6];
          const selected = offset === 0;
          const x =
            offset === 0
              ? 0
              : Math.sign(offset) *
                (Math.abs(offset) === 1 ? 97 : 176) *
                (width / 402);
          const y =
            (selected ? 337 : Math.abs(offset) === 1 ? 373 : 418) * vertical;
          return (
            <Pressable
              key={offset}
              accessibilityRole="button"
              accessibilityLabel={mood.label + " 감정 선택"}
              accessibilityState={{ selected }}
              onPress={() => setIndex((index + offset + 6) % 6)}
              style={{
                position: "absolute",
                top: y,
                left: width / 2 + x - (selected ? 44 : 31.5),
                width: selected ? 88 : 63,
                alignItems: "center",
                gap: 6,
              }}
            >
              <View
                style={{
                  width: selected ? 88 : 63,
                  height: selected ? 100 : 63,
                  borderRadius: 999,
                  backgroundColor: selected
                    ? current.color
                    : "rgba(255,255,255,.8)",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                }}
              >
                <Emotion mood={mood.id} />
                {selected && <Txt weight="semibold">{mood.label}</Txt>}
              </View>
              {!selected && <Txt color="#5A5A5A">{mood.label}</Txt>}
            </Pressable>
          );
        })}
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            top: 466 * vertical,
            left: width / 2 - 69,
          }}
        >
          <Asset source={a.imgEllipse3814} width={134.72} height={29.54} />
          <Asset
            source={a.imgEllipse3824}
            width={16}
            style={{ position: "absolute", left: 116, top: 9 }}
          />
        </View>
        <Txt
          weight="semibold"
          color="#5A5A5A"
          style={{
            position: "absolute",
            top: 609 * vertical,
            left: 20,
            right: 20,
            textAlign: "center",
          }}
        >
          {current.description}
        </Txt>
      </View>
    </Screen>
  );
}
