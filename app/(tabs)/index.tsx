import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>👋 Welcome</Text>
      <Text style={styles.subtitle}>Your personal Expo Router application</Text>

      <Link href="/profile" style={styles.card}>
        👤 Profile
      </Link>

      <Link href="/bookmarks" style={styles.card}>
        🔖 Bookmarks
      </Link>

      <Link href="/about" style={styles.card}>
        📖 About
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    color: "#CBD5E1",
    marginBottom: 40,
    textAlign: "center",
  },

  card: {
    width: "100%",
    backgroundColor: "#1E293B",
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    paddingVertical: 18,
    borderRadius: 15,
    marginVertical: 10,
    overflow: "hidden",

    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
});
