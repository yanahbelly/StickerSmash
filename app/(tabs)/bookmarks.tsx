import { StyleSheet, Text, View } from "react-native";

export default function Bookmarks() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔖 Bookmarks</Text>

      <View style={styles.item}>
        <Text style={styles.text}>📚 React Native Guide</Text>
      </View>

      <View style={styles.item}>
        <Text style={styles.text}>🚀 Expo Documentation</Text>
      </View>

      <View style={styles.item}>
        <Text style={styles.text}>💻 JavaScript Tips</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    padding: 20,
  },

  title: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 25,
    marginTop: 50,
  },

  item: {
    backgroundColor: "#1E293B",
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
  },

  text: {
    color: "#fff",
    fontSize: 18,
  },
});
