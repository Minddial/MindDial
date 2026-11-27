import React from "react";
import { Platform } from "react-native";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import LoginPage from "../pages/LoginPage";
import SignUpPage from "../pages/SignUpPage";
import HomePage from "../pages/HomePage";
import DialPage from "../pages/DialPage";
import DiaryPage from "../pages/DiaryPage";
import ShopPage from "../pages/ShopPage";
import StoragePage from "../pages/StoragePage";
import ItemsPage from "../pages/ItemsPage";
import MissionPage from "../pages/MissionPage";
import NotificationsPage from "../pages/NotificationsPage";
import ProfilePage from "../pages/ProfilePage";

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();
const tabScreens = {
  Home: HomePage,
  Shop: ShopPage,
  Storage: StoragePage,
  Profile: ProfilePage,
};
const detailScreens = {
  Login: LoginPage,
  SignUp: SignUpPage,
  Dial: DialPage,
  Diary: DiaryPage,
  Items: ItemsPage,
  Mission: MissionPage,
  Notifications: NotificationsPage,
};

function MainTabs() {
  return (
    <Tabs.Navigator
      backBehavior="initialRoute"
      screenOptions={{ headerShown: false, lazy: true }}
      tabBar={() => null}
    >
      {Object.entries(tabScreens).map(([name, component]) => (
        <Tabs.Screen key={name} name={name} component={component} />
      ))}
    </Tabs.Navigator>
  );
}
export default function AppNavigator() {
  // Explicit local preview routes; these routes contain only demo data.
  const requested =
    Platform.OS === "web" && __DEV__
      ? new URLSearchParams(globalThis.location?.search || "").get("preview")
      : null;
  const initial = tabScreens[requested]
    ? "Main"
    : detailScreens[requested]
      ? requested
      : "Login";
  return (
    <NavigationContainer
      theme={{
        ...DefaultTheme,
        colors: { ...DefaultTheme.colors, background: "#F8F6F4" },
      }}
    >
      <Stack.Navigator
        initialRouteName={initial}
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
          contentStyle: { backgroundColor: "#F8F6F4" },
        }}
      >
        <Stack.Screen
          name="Main"
          component={MainTabs}
          initialParams={
            tabScreens[requested] ? { screen: requested } : undefined
          }
        />
        {Object.entries(detailScreens).map(([name, component]) => (
          <Stack.Screen key={name} name={name} component={component} />
        ))}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
