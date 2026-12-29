import { View, Text, ActivityIndicator } from "react-native";
import { useAbout } from "../../../context/AboutContext";

export default function HomeScreen() {
  const { about, loading, error } = useAbout();

  if (loading) return <ActivityIndicator />;

  if (error) return <Text>{error}</Text>;

  return (
    <View>
      <Text>{about?.storeName}</Text>
      <Text>{about?.about}</Text>
      <Text>{about?.phones?.[0]}</Text>
    </View>
  );
}