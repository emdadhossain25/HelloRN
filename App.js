import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";

export default function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("Hello React Native!");

  const handlePress = () => {
    setCount(count + 1);
    setMessage(`You tapped ${count + 1} times! 🎉`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>
        <Text style={styles.title}>Day 37/100</Text>
        <Text style={styles.subtitle}>React Native with Expo</Text>

        <View style={styles.card}>
          <Text style={styles.message}>{message}</Text>
          <Text style={styles.count}>{count}</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={handlePress}>
          <Text style={styles.buttonText}>TAP ME! 💪</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>Built by Emdad Hossain</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: "#666",
    marginBottom: 40,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 30,
    marginBottom: 30,
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  message: {
    fontSize: 20,
    color: "#333",
    textAlign: "center",
    marginBottom: 16,
  },
  count: {
    fontSize: 56,
    fontWeight: "bold",
    color: "#007AFF",
    textAlign: "center",
  },
  button: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 48,
    paddingVertical: 18,
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: "#007AFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  footer: {
    fontSize: 14,
    color: "#999",
    marginTop: 30,
  },
});
