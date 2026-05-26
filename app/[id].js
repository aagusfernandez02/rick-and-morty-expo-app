import { Link, Stack } from "expo-router";
import { View, Text, ActivityIndicator, ScrollView, Image } from "react-native";
import { useLocalSearchParams } from "expo-router";
import Screen from "../components/Screen";
import { useEffect, useState } from "react";
import { Status } from "../components/Status";

export default function Detail() {
  const { id } = useLocalSearchParams();
  const [characterInfo, setCharacterInfo] = useState(null);

  useEffect(() => {
    if (id) {
      fetch(`https://rickandmortyapi.com/api/character/${id}`)
        .then((res) => res.json())
        .then((data) => {
          setCharacterInfo(data);
        })
        .catch((err) => {
          console.error("Failed to fetch character details:", err);
        });
    }
  }, [id]);

  return (
    <Screen>
      <Stack.Screen
        options={{
          headerStyle: { backgroundColor: "black" },
          headerTintColor: "white",
          headerTitle: characterInfo ? characterInfo.name : "Cargando...",
          headerRight: () => null,
          headerLeft: () => null,
        }}
      />
      {characterInfo === null ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator color="green" size="large" />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={{ alignItems: "center", paddingBottom: 24 }}
          className="w-full"
        >
          <Image
            source={{ uri: characterInfo.image }}
            className="w-64 h-64 rounded-3xl mb-6 border border-white/10 mt-4"
          />

          <Text className="text-3xl font-extrabold text-white text-center mb-6 px-4">
            {characterInfo.name}
          </Text>

          <View className="w-full bg-white/10 rounded-2xl p-5 mb-4 border border-white/10">
            <View className="flex-row items-center justify-between pb-3 border-b border-white/10">
              <Text className="text-gray-400 text-base font-semibold">
                Status
              </Text>
              <Status
                status={characterInfo.status}
                displayBulletPoint={false}
              />
            </View>

            <View className="flex-row items-center justify-between py-3 border-b border-white/10">
              <Text className="text-gray-400 text-base font-semibold">
                Specie
              </Text>
              <Text className="text-white text-base font-bold">
                {characterInfo.species}
              </Text>
            </View>

            <View className="flex-row items-center justify-between py-3 border-b border-white/10">
              <Text className="text-gray-400 text-base font-semibold">
                Gender
              </Text>
              <Text className="text-white text-base font-bold">
                {characterInfo.gender}
              </Text>
            </View>

            <View className="flex-row items-center justify-between py-3 border-b border-white/10">
              <Text className="text-gray-400 text-base font-semibold">
                Origin
              </Text>
              <Text className="text-white text-base font-bold text-right max-w-[60%]">
                {characterInfo.origin?.name}
              </Text>
            </View>

            <View className="flex-row items-center justify-between pt-3">
              <Text className="text-gray-400 text-base font-semibold">
                Location
              </Text>
              <Text className="text-white text-base font-bold text-right max-w-[60%]">
                {characterInfo.location?.name}
              </Text>
            </View>
          </View>

          {characterInfo.episode && (
            <View className="w-full bg-white/10 rounded-2xl p-5 border border-white/10">
              <Text className="text-gray-400 text-base font-semibold mb-1">
                Episodes appearances
              </Text>
              <Text className="text-white text-2xl font-black">
                {characterInfo.episode.length}{" "}
                {characterInfo.episode.length === 1 ? "episode" : "episodes"}
              </Text>
            </View>
          )}
        </ScrollView>
      )}
    </Screen>
  );
}
