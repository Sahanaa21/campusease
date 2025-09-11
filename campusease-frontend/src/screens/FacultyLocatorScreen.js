import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TextInput, StyleSheet } from "react-native";
import api from "../utils/api";

export default function FacultyLocatorScreen() {
  const [list, setList] = useState([]);
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    fetchFaculty();
  }, []);

  useEffect(() => {
    setFiltered(list.filter(f => f.name.toLowerCase().includes(query.toLowerCase())));
  }, [query, list]);

  const fetchFaculty = async () => {
    try {
      const res = await api.get("/faculty");
      setList(res.data);
      setFiltered(res.data);
    } catch (err) {
      console.log("faculty err", err.message);
    }
  };

  return (
    <View style={{flex:1,padding:12}}>
      <TextInput style={styles.search} placeholder="Search faculty name" value={query} onChangeText={setQuery} />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item._id}
        renderItem={({item}) => (
          <View style={styles.item}>
            <Text style={{fontWeight:"700"}}>{item.name}</Text>
            <Text>Cabin: {item.cabin || "N/A"}</Text>
            <Text>Email: {item.email}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>No faculty found</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  search:{borderWidth:1,borderColor:"#ddd",padding:8,borderRadius:8,marginBottom:12},
  item:{padding:12,borderWidth:1,borderColor:"#eee",borderRadius:8,marginBottom:8}
});
