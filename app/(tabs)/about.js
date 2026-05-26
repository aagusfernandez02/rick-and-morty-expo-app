import { Link, Stack } from "expo-router";
import { ScrollView, Text } from "react-native";
import Screen from "../../components/Screen";
import { View } from "react-native";

export default function About() {
  return (
    <Screen>
      <Stack.Screen
        options={{
          headerStyle: { backgroundColor: "green" },
          headerLeft: () => {},
          headerRight: () => {},
          headerTitle: "Volver",
        }}
      />
      <ScrollView className="pr-1">
        <Text className="font-bold text-white mb-6 text-3xl">
          Sobre el proyecto
        </Text>

        <Text className="text-white/80 text-lg mb-6 leading-6">
          Esta aplicación fue desarrollada a modo de práctica para aprender los
          conceptos fundamentales del desarrollo de aplicaciones móviles
          utilizando el ecosistema de{" "}
          <Text className="text-green-500 font-bold">Expo</Text> y{" "}
          <Text className="text-green-500 font-bold">React Native</Text>.
        </Text>

        <View className="bg-white/10 rounded-2xl p-5 mb-6 border border-white/10">
          <Text className="text-white font-extrabold text-xl mb-4">
            ¿Qué se puso en práctica?
          </Text>

          <View className="mb-4">
            <Text className="text-green-400 font-bold text-base mb-1">
              🚀 Desarrollo con Expo
            </Text>
            <Text className="text-white/70 text-sm leading-5">
              Uso de Expo Router para navegación basada en archivos,
              configuración de Tabs y Stack, y optimización para Android y iOS.
            </Text>
          </View>

          <View className="mb-4">
            <Text className="text-green-400 font-bold text-base mb-1">
              🔌 Consumo de APIs
            </Text>
            <Text className="text-white/70 text-sm leading-5">
              Integración y peticiones HTTP asíncronas para obtener datos de
              personajes desde la API pública de Rick and Morty.
            </Text>
          </View>

          <View>
            <Text className="text-green-400 font-bold text-base mb-1">
              📱 Renderizado de Datos
            </Text>
            <Text className="text-white/70 text-sm leading-5">
              Uso de FlatList, ScrollView y estados dinámicos para mostrar
              listados interactivos y pantallas de detalle con un diseño
              premium.
            </Text>
          </View>
        </View>

        <Text className="text-white/50 text-xs text-center mt-4">
          Versión 1.0.0
        </Text>
      </ScrollView>
    </Screen>
  );
}
