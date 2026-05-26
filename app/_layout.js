import { Pressable, Text, View } from "react-native";
import { Link, Slot, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "../global.css";
import { InfoIcon } from "../components/Icons";
import { Logo } from "../components/Logo";

export default function Layout() {
  return (
    <View className="flex-1">
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "black" },
          headerTintColor: "white",
          headerTitle: "",
          headerLeft: () => <Logo />,
        }}
      />
    </View>
  );
}
