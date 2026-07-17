import { StyleSheet, Text, View } from "react-native";

export default function About() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📖 About</Text>

      <View style={styles.card}>
        <Text style={styles.heading}>Welcome!</Text>

        <Text style={styles.description}>
          This application was built using React Native and Expo Router. It
          demonstrates simple navigation between screens while maintaining a
          clean, modern, and responsive design.
        </Text>

        <Text style={styles.sectionTitle}>✨ Features</Text>

        <Text style={styles.item}>🏠 Home Screen</Text>
        <Text style={styles.item}>👤 Profile Screen</Text>
        <Text style={styles.item}>🔖 Bookmarks Screen</Text>
        <Text style={styles.item}>📖 About Screen</Text>

        <Text style={styles.footer}>Version 1.0.0</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    padding: 20,
    justifyContent: "center",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  card: {
    backgroundColor: "#1E293B",
    borderRadius: 18,
    padding: 24,
    elevation: 5,
  },

  heading: {
    color: "#38BDF8",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },

  description: {
    color: "#CBD5E1",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 25,
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
  },

  item: {
    color: "#F8FAFC",
    fontSize: 17,
    marginBottom: 10,
  },

  footer: {
    marginTop: 30,
    textAlign: "center",
    color: "#94A3B8",
    fontSize: 14,
  },
});
