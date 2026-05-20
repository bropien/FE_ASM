import React, { useEffect, useState } from "react";
import { View, Text, Button, ScrollView, TouchableOpacity } from "react-native";

export default function DashboardScreen({ navigation }) {
  const [farms, setFarms] = useState([]);
  const [summary, setSummary] = useState({
    totalHewan: 0,
    totalAsset: 0,
    jenisTerbanyak: "",
    hargaTermahal: 0,
  });

  useEffect(() => {
    fetch("http://10.1.11.239:8080/api/farm/getAll") 
      .then(res => res.json())
      .then(data => {
        setFarms(data);
        calculateSummary(data);
      })
      .catch(err => console.error(err));
  }, []);

  const calculateSummary = (data) => {
    const totalHewan = data.length;
    const totalAsset = data.reduce((sum, item) => sum + item.hargaHewan, 0);

    const countJenis = {};
    data.forEach(item => {
      countJenis[item.jenisHewan] = (countJenis[item.jenisHewan] || 0) + 1;
    });
    const jenisTerbanyakKey = Object.keys(countJenis).reduce((a, b) =>
      countJenis[a] > countJenis[b] ? a : b
    );
    const jenisMap = { "Sapi": "Sapi", "Domba": "Domba", "Kambing": "Kambing" };
    const jenisTerbanyak = jenisMap[jenisTerbanyakKey] || "Unknown";

    const hargaTermahal = Math.max(...data.map(item => item.hargaHewan));

    setSummary({ totalHewan, totalAsset, jenisTerbanyak, hargaTermahal });
  };

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 10 }}>Dashboard</Text>
      <View>
        <View style={{ flexDirection: "row", justifyContent: "space-between", backgroundColor: "#b95803", padding: 30, borderRadius: 5, marginBottom: 5 }}>
            <Text style={{ color: "#000000", fontWeight: "bold" }}>Total Hewan: {summary.totalHewan}</Text>
        </View>
        <View style={{ flexDirection: "row", justifyContent: "space-between", backgroundColor: "#00a6ffd1", padding: 30, borderRadius: 5, marginBottom: 5 }}>
            <Text style={{ color: "#000000", fontWeight: "bold" }}>Total Asset: Rp {summary.totalAsset}</Text>
        </View>
        <View style={{ flexDirection: "row", justifyContent: "space-between", backgroundColor: "#b95803", padding: 30, borderRadius: 5, marginBottom: 5 }}>
            <Text style={{ color: "#000000", fontWeight: "bold" }}>Jenis Terbanyak: {summary.jenisTerbanyak}</Text>
        </View>
        <View style={{ flexDirection: "row", justifyContent: "space-between", backgroundColor: "#00a6ffd1", padding: 30, borderRadius: 5, marginBottom: 5 }}>
            <Text style={{ color: "#000000", fontWeight: "bold" }}>Harga Termahal: Rp {summary.hargaTermahal}</Text>
        </View>
      </View>

      <View style={{ marginVertical: 20 }}>
        <Text style={{ fontSize: 22, marginBottom: 10 }}>Features</Text>
        <TouchableOpacity title="Sapi" onPress={() => navigation.navigate("Sapi")}>
            <Text style={{ backgroundColor: "#369ccf", padding: 10, borderRadius: 5, flexDirection: "row", marginBottom: 5 }}>Sapi</Text>
        </TouchableOpacity>
        <TouchableOpacity title="Domba" onPress={() => navigation.navigate("Domba")}>
            <Text style={{ backgroundColor: "#369ccf", padding: 10, borderRadius: 5, flexDirection: "row", marginBottom: 5 }}>Domba</Text>
        </TouchableOpacity>
        <TouchableOpacity title="Kambing" onPress={() => navigation.navigate("Kambing")}>
            <Text style={{ backgroundColor: "#369ccf", padding: 10, borderRadius: 5, flexDirection: "row", marginBottom: 5 }}>Kambing</Text>
        </TouchableOpacity>
      </View>

      <View style={{ marginVertical: 20 }}>
        <Text style={{ fontSize: 22, marginBottom: 10 }}>Form Data</Text>
        <TouchableOpacity title="+ Add Data" onPress={() => navigation.navigate("Detail", { mode: "add" })}>
            <Text style={{ backgroundColor: "#369ccf", padding: 30, borderRadius: 5, flexDirection: "row", marginBottom: 5 }}>+ Add Data</Text>
        </TouchableOpacity>
      </View>

      
    </ScrollView>
  );
}
