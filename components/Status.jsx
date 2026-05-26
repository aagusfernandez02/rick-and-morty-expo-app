import { Text, View } from "react-native";

export function Status({ status, displayBulletPoint = true }) {
  const getColor = () => {
    if (status.toLowerCase() === "alive") return "text-green-500";
    if (status.toLowerCase() === "dead") return "text-red-500";
    if (status.toLowerCase() === "unknown") return "text-gray-500";
  };

  return (
    <View>
      <Text className={`font-bold text-[16px] ${getColor()}`}>
        {displayBulletPoint && "- "}
        {status}
      </Text>
    </View>
  );
}
