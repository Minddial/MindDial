import React from "react";
import { View, Platform } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import { StatusBar } from "expo-status-bar";
import { MindDialProvider, useMindDial } from "./state/MindDialProvider";
import AppNavigator from "./navigation/AppNavigator";
import Splash from "./components/Splash";
import { Txt } from "./components/ui/Primitives";
function Content() {
  const { ready } = useMindDial();
  const [loaded, error] = useFonts({
    "SUIT-Medium": require("./assets/fonts/SUIT-Medium.ttf"),
    "SUIT-SemiBold": require("./assets/fonts/SUIT-SemiBold.ttf"),
    "SUIT-Bold": require("./assets/fonts/SUIT-Bold.ttf"),
  });
  if (error)
    return (
      <View style={{ flex: 1, justifyContent: "center", padding: 24 }}>
        <Txt>글꼴을 불러오지 못했어요. 앱을 다시 실행해 주세요.</Txt>
      </View>
    );
  if (!loaded || !ready) return <Splash />;
  return <AppNavigator />;
}
export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <View
        style={{ flex: 1, alignItems: "center", backgroundColor: "#ECEDEB" }}
      >
        <View
          style={{ flex: 1, width: "100%", maxWidth: 402, overflow: "hidden" }}
        >
          <MindDialProvider>
            <Content />
          </MindDialProvider>
        </View>
      </View>
    </SafeAreaProvider>
  );
}
