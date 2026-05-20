import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const checkLogin = async () => {
      const loggedIn = await AsyncStorage.getItem("isLoggedIn");
      if (loggedIn === "true") {
        navigation.replace("Farm_090");
      }
    };
    checkLogin();
  }, []);

  const handleLogin = async () => {
    if (username === "zakky" && password === "090") {
      await AsyncStorage.setItem("isLoggedIn", "true");
      await AsyncStorage.setItem("username", username);
      navigation.replace("Farm_090");
    } else {
      alert("Username atau password salah!");
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 10 }}>Login</Text>
      <TextInput placeholder="Username" value={username} onChangeText={setUsername} style={{ borderWidth: 1, marginBottom: 10, padding: 8 }} />
      <TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} style={{ borderWidth: 1, marginBottom: 10, padding: 8 }} />
      <TouchableOpacity title="Login" onPress={handleLogin} style={{ backgroundColor: "#369ccf", padding: 10, borderRadius: 5 }}>
        <Text style={{ color: "white", fontWeight: "bold" }}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}
