import React, { useState } from "react";
import { View, Pressable } from "react-native";
import {
  Screen,
  Header,
  Txt,
  Asset,
  Empty,
  Dialog,
} from "../components/ui/Primitives";
import BottomNav from "../components/ui/BottomNav";
import { figma } from "../assets/figma";
import { useMindDial } from "../state/MindDialProvider";
function relativeTime(time) {
  const minutes = Math.max(0, Math.floor((Date.now() - time) / 60000));
  return minutes < 1
    ? "방금 전"
    : minutes < 60
      ? minutes + "분 전"
      : minutes < 1440
        ? Math.floor(minutes / 60) + "시간 전"
        : new Date(time).toLocaleDateString("ko-KR", {
            month: "long",
            day: "numeric",
          });
}
export default function NotificationsPage({ navigation }) {
  const { state, act } = useMindDial();
  const [editing, setEditing] = useState(false);
  const [oldest, setOldest] = useState(false);
  const [error, setError] = useState("");
  const notes = [...state.notifications].sort((a, b) =>
    oldest ? a.createdAt - b.createdAt : b.createdAt - a.createdAt,
  );
  async function remove(id) {
    try {
      await act({ type: "dismissNotification", notificationId: id });
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <Screen
      header={
        <Header
          title="알림"
          right={
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={editing ? "편집 완료" : "알림 편집"}
              onPress={() => setEditing((v) => !v)}
              hitSlop={12}
            >
              <Asset source={figma["308:13400"].imgPencil} />
            </Pressable>
          }
        />
      }
      footer={<BottomNav active="Home" navigation={navigation} />}
      contentStyle={{ padding: 20, paddingTop: 10 }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="알림 정렬 변경"
        onPress={() => setOldest((v) => !v)}
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 6,
          alignSelf: "flex-end",
          marginBottom: 12,
        }}
      >
        <Txt size={14} color="#999">
          {oldest ? "오래된순" : "최신순"}
        </Txt>
        <Asset source={figma["308:13400"].imgMenu05} width={16} />
      </Pressable>
      {notes.length ? (
        <View style={{ gap: 12 }}>
          {notes.map((n) => (
            <View
              key={n.id}
              style={{
                padding: 16,
                backgroundColor: "white",
                borderRadius: 12,
                flexDirection: "row",
                gap: 12,
                alignItems: "flex-start",
              }}
            >
              <Txt style={{ flex: 1 }} color="#3F3F3F">
                {n.text}
              </Txt>
              {editing ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="알림 삭제"
                  onPress={() => remove(n.id)}
                >
                  <Txt size={14} color="#D75454">
                    삭제
                  </Txt>
                </Pressable>
              ) : (
                <Txt size={13} color="#999">
                  {relativeTime(n.createdAt)}
                </Txt>
              )}
            </View>
          ))}
        </View>
      ) : (
        <Empty
          title="아직 도착한 알림이 없어요"
          description="마음 날씨를 기록하고 나면 다정한 소식들이 여기로 찾아올 거예요!"
        />
      )}
      <Dialog
        visible={!!error}
        title="알림 안내"
        description={error}
        onClose={() => setError("")}
      />
    </Screen>
  );
}
