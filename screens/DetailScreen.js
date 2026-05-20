import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button } from "react-native";

export default function DetailScreen({ route, navigation }) {
  const { farm, mode } = route.params || {};
  const [pemilikHewan, setPemilikHewan] = useState(farm?.pemilikHewan || "");
  const [jenisHewan, setJenisHewan] = useState(farm?.jenisHewan?.toString() || "");
  const [kandangHewan, setKandangHewan] = useState(farm?.kandangHewan || "");
  const [beratHewan, setBeratHewan] = useState(farm?.beratHewan?.toString() || "");
  const [hargaHewan, setHargaHewan] = useState(farm?.hargaHewan?.toString() || "");

  const isDetail = mode !== "add";

  useEffect(() => {
    if (!isDetail) {
      let hargaPerKg = 0;
      if (jenisHewan === "1") hargaPerKg = 10000; 
      if (jenisHewan === "2") hargaPerKg = 7500; 
      if (jenisHewan === "3") hargaPerKg = 6000; 

      const total = (parseInt(beratHewan) || 0) * hargaPerKg;
      setHargaHewan(total.toString());
    }
  }, [jenisHewan, beratHewan]);

  const handleSave = () => {
    const newFarm = {
      pemilikHewan,
      jenisHewan: parseInt(jenisHewan),
      kandangHewan,
      beratHewan: parseInt(beratHewan),
      hargaHewan: parseInt(hargaHewan),
    };

    fetch("http://10.1.11.239:8080/api/farm/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newFarm),
    })
      .then(res => res.json())
      .then(() => {
        alert("Data berhasil ditambahkan!");
        navigation.goBack();
      })
      .catch(err => console.error(err));
  };

  const handleDelete = () => {
    fetch(`http://10.1.11.239:8080/api/farm/delete/${farm.idHewan}`, {
      method: "DELETE",
    })
      .then(() => {
        alert("Data berhasil dihapus!");
        navigation.goBack();
      })
      .catch(err => console.error(err));
  };

  return (
    <View style={{ padding: 20, backgroundColor: "#c1c1c1", borderRadius: 30 }}>
      <Text style={{ fontSize: 22, marginBottom: 10 }}>
        {isDetail ? "Detail Hewan" : "Tambah Hewan"}
      </Text>

      <TextInput
        placeholder="Pemilik"
        value={pemilikHewan}
        onChangeText={setPemilikHewan}
        editable={!isDetail}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />
      <TextInput
        placeholder="1=Sapi,2=Domba,3=Kambing"
        value={jenisHewan}
        onChangeText={setJenisHewan}
        editable={!isDetail}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />
      <TextInput
        placeholder="Kandang"
        value={kandangHewan}
        onChangeText={setKandangHewan}
        editable={!isDetail}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />
      <TextInput
        placeholder="Berat"
        value={beratHewan}
        onChangeText={setBeratHewan}
        keyboardType="numeric"
        editable={!isDetail}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />
      <TextInput
        placeholder="Harga (auto)"
        value={hargaHewan}
        keyboardType="numeric"
        editable={false}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8, backgroundColor: "#ddd" }}
      />

      {isDetail ? (
        <Button title="Delete" color="red" onPress={handleDelete} />
      ) : (
        <Button title="Save" onPress={handleSave} />
      )}
    </View>
  );
}
