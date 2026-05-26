import { useEffect, useRef } from "react";
import {
  Image,
  Text,
  View,
  StyleSheet,
  Animated,
  Pressable,
} from "react-native";
import { Status } from "./Status";
import { Link } from "expo-router";

export function AnimateCharacterCard({ character, index }) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 500,
      delay: index * 500,
      useNativeDriver: true,
    }).start();
  }, [opacity, index]);

  return (
    <Animated.View style={{ opacity }}>
      <CharacterCard character={character} />
    </Animated.View>
  );
}

export function CharacterCard({ character }) {
  return (
    <Link href={`/${character.id}`} asChild>
      <Pressable className="rounded-lg active:opacity-80 border-black border-2 active:border-white mb-8">
        <View
          key={character.id}
          className="flex-row justify-start items-center bg-gray-200/10 rounded-md py-2 px-2"
        >
          <Image source={{ uri: character.image }} style={styles.image} />
          <View className="flex justify-start items-start max-w-[30vw] min-w-[30vw] ml-4">
            <Text style={styles.name}>{character.name}</Text>
            <Text style={styles.species}>- {character.species}</Text>
            <Text style={styles.gender}>- {character.gender}</Text>
            <Status status={character.status} />
          </View>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 30,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
  species: {
    fontSize: 16,
    color: "#fff",
  },
  status: {
    fontSize: 16,
    color: "#fff",
  },
  gender: {
    fontSize: 16,
    color: "#fff",
  },
});
