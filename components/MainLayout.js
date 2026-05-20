import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

export default function MainLayout({ title, navigation, children }) {
  return (
    <View style={{ flex: 1, flexDirection: "row" }}>
      <View style={{ width: 100, backgroundColor: "#2196F3", paddingTop: 40 }}>
        <TouchableOpacity onPress={() => navigation.navigate("Home")} style={{ padding: 16 }}>
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("Rent")} style={{ padding: 16 }}>
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Rent</Text>
        </TouchableOpacity>
      </View>

      <View style={{ flex: 1 }}>
        <View style={{ backgroundColor: "#1976D2", padding: 16 }}>
          <Text style={{ color: "#fff", fontSize: 18, fontWeight: "bold" }}>{title}</Text>
        </View>
        <View style={{ flex: 1, padding: 16 }}>
          {children}
        </View>
      </View>
    </View>
  );
}
