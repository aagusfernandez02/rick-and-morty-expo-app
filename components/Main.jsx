import { useEffect, useState } from "react";
import {
  View,
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AnimateCharacterCard } from "./CharacterCard";
import { Logo } from "./Logo";
import { Link } from "expo-router";
import { InfoIcon } from "../components/Icons";
import Screen from "./Screen";

export function Main() {
  const [characters, setCharacters] = useState([]);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then((res) => res.json())
      .then((data) => {
        setTimeout(() => {
          if (data && Array.isArray(data.results)) {
            setCharacters(data.results);
          }
        }, 5000);
      })
      .catch((err) => {
        console.error("Failed to fetch characters:", err);
      });
  }, []);

  return (
    <Screen>
      {characters.length === 0 ? (
        <ActivityIndicator size={"large"} color={"#fff"} />
      ) : (
        <FlatList
          data={characters}
          keyExtractor={(character) => character.id}
          renderItem={({ item, index }) => (
            <AnimateCharacterCard character={item} index={index} />
          )}
        />
      )}
    </Screen>
  );
}
