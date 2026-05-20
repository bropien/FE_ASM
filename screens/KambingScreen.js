import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Button } from "react-native";

export default function KambingScreen({ navigation }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://10.1.11.239:8080/api/farm/getByType/3")
      .then(res => res.json())
      .then(json => setData(json))
      .catch(err => console.error(err));
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 10 }}>Data Kambing</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => item.idHewan.toString()}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 10 ,padding:20, backgroundColor:"#bdbdbd", borderRadius:5}}>
            <Text>Pemilik: {item.pemilikHewan}</Text>
            <Text>Kandang: {item.kandangHewan}</Text>
            <Text>Berat: {item.beratHewan} kg</Text>
            <Text>Harga: Rp {item.hargaHewan}</Text>
            <Button title="Detail" onPress={() => navigation.navigate("Detail", { farm: item })} />
          </View>
        )}
      />    
    </View>
  );
}
