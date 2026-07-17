import { StyleSheet, Text, View } from "react-native";

export default function Profile() {
  return (
    <View style={styles.container}>
      <Text style={styles.avatar}>👤</Text>

      <Text style={styles.name}>Alyanah Belle </Text>

      <Text style={styles.info}>📧 alyanahbelleonobacunawa@email.com</Text>

      <Text style={styles.info}> I ♥︎ Justin Bieber</Text>

      <Text style={styles.info}>📍 Philippines</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    justifyContent: "center",
    alignItems: "center",
  },

  avatar: {
    fontSize: 80,
    marginBottom: 20,
  },

  name: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },

  info: {
    color: "#CBD5E1",
    fontSize: 18,
    marginVertical: 4,
  },
});
