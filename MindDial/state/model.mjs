export const STORE_VERSION = 1;
export const localDate = (date = new Date()) => {
  const d = new Date(date);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
};
export function createState(now = Date.now()) {
  return {
    version: STORE_VERSION,
    tickets: 5,
    entries: [],
    capsules: [],
    fortunes: [],
    stickers: [],
    notifications: [],
    rewardedDates: [],
    completedMissions: [],
    lastDraw: null,
    createdAt: now,
  };
}
export function restoreState(value) {
  if (
    !value ||
    value.version !== STORE_VERSION ||
    !Number.isInteger(value.tickets) ||
    value.tickets < 0 ||
    ![
      "entries",
      "capsules",
      "fortunes",
      "stickers",
      "notifications",
      "rewardedDates",
      "completedMissions",
    ].every((k) => Array.isArray(value[k]))
  ) {
    throw new Error(
      "저장된 기록을 읽지 못했어요. 데이터를 초기화하지 않고 보관했어요.",
    );
  }
  return value;
}
const allowedMoods = ["expectation", "joy", "calm", "sad", "anxiety", "anger"];
const positive = ["expectation", "joy", "calm"];
export function updateState(state, action) {
  const now = action.now ?? Date.now();
  const id = action.id || String(now);
  switch (action.type) {
    case "record": {
      const text = String(action.text || "").trim();
      if (
        !text ||
        [...text].length > 200 ||
        !allowedMoods.includes(action.mood)
      )
        throw new Error("감정과 1~200자의 내용을 입력해 주세요.");
      const date = localDate(now);
      const previous = state.entries.find((e) => e.date === date);
      const entry = {
        id: previous?.id || id,
        date,
        mood: action.mood,
        text,
        createdAt: previous?.createdAt || now,
        updatedAt: now,
      };
      const reward = !state.rewardedDates.includes(date);
      return {
        ...state,
        entries: [entry, ...state.entries.filter((e) => e.date !== date)],
        tickets: state.tickets + (reward ? 1 : 0),
        rewardedDates: reward
          ? [...state.rewardedDates, date]
          : state.rewardedDates,
        notifications: reward
          ? [
              {
                id: id + "-record",
                text: "오늘의 감정을 기록했어요. 티켓 1장을 받았어요.",
                createdAt: now,
              },
              ...state.notifications,
            ]
          : state.notifications,
      };
    }
    case "capsule": {
      const entry = state.entries.find((e) => e.id === action.entryId);
      const message = String(action.message || "").trim();
      if (
        !entry ||
        !positive.includes(entry.mood) ||
        !message ||
        [...message].length > 20
      )
        throw new Error("타임캡슐에 남길 한마디를 20자 안으로 적어주세요.");
      if (state.capsules.some((c) => c.entryId === entry.id))
        throw new Error("이 기록은 이미 타임캡슐에 담았어요.");
      return {
        ...state,
        capsules: [
          {
            id,
            entryId: entry.id,
            mood: entry.mood,
            text: entry.text,
            message,
            createdAt: now,
            openedAt: null,
          },
          ...state.capsules,
        ],
      };
    }
    case "openCapsule":
      return {
        ...state,
        capsules: state.capsules.map((c) =>
          c.id === action.capsuleId ? { ...c, openedAt: c.openedAt || now } : c,
        ),
      };
    case "mission": {
      const entry = state.entries.find((e) => e.id === action.entryId);
      if (!entry || positive.includes(entry.mood))
        throw new Error("먼저 오늘의 감정을 기록해 주세요.");
      if (state.completedMissions.includes(entry.id)) return state;
      return {
        ...state,
        tickets: state.tickets + 1,
        completedMissions: [...state.completedMissions, entry.id],
        notifications: [
          {
            id: id + "-mission",
            text: "생각 벗어나기 미션을 완료했어요. 티켓 1장을 받았어요.",
            createdAt: now,
          },
          ...state.notifications,
        ],
      };
    }
    case "draw": {
      if (!["sticker", "canvas"].includes(action.kind))
        throw new Error("올바른 뽑기를 선택해 주세요.");
      const cost = action.kind === "canvas" ? 3 : 1;
      if (state.tickets < cost)
        throw new Error(
          "티켓이 부족해요. 감정을 기록하고 미션을 완료해 보세요.",
        );
      const index = Number.isInteger(action.index)
        ? Math.abs(action.index) % (action.kind === "sticker" ? 6 : 3)
        : 0;
      const reward = { id, kind: action.kind, index, createdAt: now };
      return {
        ...state,
        tickets: state.tickets - cost,
        lastDraw: reward,
        stickers:
          action.kind === "sticker"
            ? [...new Set([...state.stickers, index])]
            : state.stickers,
        fortunes:
          action.kind === "canvas"
            ? [reward, ...state.fortunes]
            : state.fortunes,
        notifications: [
          {
            id: id + "-draw",
            text:
              action.kind === "sticker"
                ? "새로운 스티커를 보관함에 담았어요."
                : "나를 위한 행운 문구가 도착했어요.",
            createdAt: now,
          },
          ...state.notifications,
        ],
      };
    }
    case "dismissNotification":
      return {
        ...state,
        notifications: state.notifications.filter(
          (n) => n.id !== action.notificationId,
        ),
      };
    default:
      throw new Error("처리할 수 없는 작업이에요.");
  }
}
