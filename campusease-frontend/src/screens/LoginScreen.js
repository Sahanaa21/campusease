import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import axios from "axios";

// 🔧 CHANGE this IP to your system’s local IPv4 (use ipconfig)
// Example: 192.168.0.117 (same one you used in Postman)
const API_BASE = "http://192.168.31.180:5000/api";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Please enter both email and password");
      return;
    }

    try {
      const res = await axios.post(`${API_BASE}/auth/login`, { email, password });

      const { token, user } = res.data;
      console.log("✅ Logged in successfully:", user);

      // Save token and user details locally (AsyncStorage or SecureStore)
      // For now, just show success
      Alert.alert("Login Successful!", `Welcome ${user.name}`);

      // Redirect to Dashboard
      navigation.reset({
        index: 0,
        routes: [{ name: "Dashboard" }],
      });
    } catch (err) {
      console.log("❌ Login Error:", err.response?.data || err.message);
      Alert.alert("Login failed", err.response?.data?.message || "Try again later.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CampusEase</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button title="Login" onPress={handleLogin} />

      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text style={styles.small}>Don’t have an account? Register here</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#f9f9f9" },
  title: { fontSize: 28, fontWeight: "700", textAlign: "center", marginBottom: 30 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    backgroundColor: "#fff",
  },
  small: { marginTop: 18, color: "#007bff", textAlign: "center" },
});
