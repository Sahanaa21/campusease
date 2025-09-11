import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity } from "react-native";
import api, { saveAuth } from "../utils/api";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", { email, password });
      const { token, user } = res.data;
      await saveAuth(token, user);
      navigation.reset({ index: 0, routes: [{ name: "Dashboard" }] });
    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Login failed. Check email/password.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CampusEase</Text>
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <Button title="Login" onPress={handleLogin} />
      <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
        <Text style={styles.small}>Create test user? (use Register from Postman)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,justifyContent:"center",padding:20},
  title:{fontSize:28,fontWeight:"700",textAlign:"center",marginBottom:20},
  input:{borderWidth:1,borderColor:"#ccc",padding:10,marginBottom:12,borderRadius:6},
  small:{marginTop:16,color:"#0077cc",textAlign:"center"}
});
