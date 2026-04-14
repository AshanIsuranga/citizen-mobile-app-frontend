import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const { user, token } = useLocalSearchParams();

  const parsedUser = user ? JSON.parse(user as string) : null;

  const handleLogout = () => {
    router.replace("/login");
  };

  if (!parsedUser || !token) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>No session data</Text>

        <TouchableOpacity style={styles.button} onPress={handleLogout}>
          <Text style={styles.buttonText}>Go to Login</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome 👋</Text>

      <View style={styles.card}>
        <Text style={styles.label}>User ID:</Text>
        <Text style={styles.value}>{parsedUser.id}</Text>

        <Text style={styles.label}>Username:</Text>
        <Text style={styles.value}>{parsedUser.username}</Text>
      </View>

      <View style={styles.tokenBox}>
        <Text style={styles.tokenLabel}>JWT Token:</Text>
        <Text style={styles.tokenText} numberOfLines={3}>
          {token}
        </Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 3,
  },
  label: {
    fontWeight: "bold",
    marginTop: 10,
  },
  value: {
    fontSize: 16,
  },
  tokenBox: {
    backgroundColor: "#222",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  tokenLabel: {
    color: "#aaa",
    marginBottom: 5,
  },
  tokenText: {
    color: "#fff",
    fontSize: 12,
  },
  button: {
    backgroundColor: "#dc3545",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});