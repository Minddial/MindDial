import React from "react";
import { View, Pressable } from "react-native";
import { Asset, Txt } from "./Primitives";
import { figma } from "../../assets/figma";
import { colors } from "../../theme/tokens";
const activeFrames = {
  Home: "267:17565",
  Shop: "267:17432",
  Storage: "267:17891",
  Profile: "267:17905",
};
const tabs = [
  ["Home", "홈", "imgHome04", "267:17565"],
  ["Shop", "뽑기상점", "imgStar", "267:17432"],
  ["Storage", "보관함", "imgBox", "267:17891"],
  ["Profile", "내 정보", "imgUserProfile03", "267:17905"],
];
export default function BottomNav({ active, navigation }) {
  return (
    <View style={{ paddingHorizontal: 20, paddingTop: 0, paddingBottom: 14 }}>
      <View
        style={{
          flexDirection: "row",
          gap: 4,
          padding: 8,
          borderRadius: 999,
          backgroundColor: "white",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.08,
          shadowRadius: 6,
          elevation: 4,
        }}
      >
        {tabs.map(([route, label, icon, frame]) => (
          <Pressable
            key={route}
            accessibilityRole="tab"
            accessibilityState={{ selected: active === route }}
            accessibilityLabel={label}
            onPress={() => navigation.navigate("Main", { screen: route })}
            style={{
              flex: 1,
              minHeight: 56,
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
              borderRadius: 999,
              backgroundColor:
                active === route ? colors.selected : "transparent",
            }}
          >
            <Asset
              source={figma[activeFrames[active] || "267:17565"][icon]}
              width={24}
            />
            <Txt
              size={13}
              weight={active === route ? "bold" : "medium"}
              color={active === route ? "#2E2E2E" : colors.muted}
            >
              {label}
            </Txt>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
