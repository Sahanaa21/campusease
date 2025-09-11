import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import api from "../utils/api";

const RoomItem = ({ room }) => (
  <View style={styles.room}>
    <Text style={{fontWeight:"700"}}>{room.name}</Text>
    <Text>{room.building} • capacity: {room.capacity || "-"}</Text>
    <Text style={{marginTop:6}}>{room.isBooked ? "Occupied" : "Free"}</Text>
  </View>
);

export default function ClassroomScreen({ navigation }) {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    fetchRooms();
    const interval = setInterval(fetchRooms, 5000); // refresh every 5s
    return () => clearInterval(interval);
  }, []);

  const fetchRooms = async () => {
    try {
      const res = await api.get("/classrooms");
      setRooms(res.data);
    } catch (err) {
      console.log("rooms err", err.message);
    }
  };

  return (
    <View style={{flex:1,padding:12}}>
      <FlatList
        data={rooms}
        keyExtractor={(item) => item._id}
        renderItem={({item}) => <RoomItem room={item} />}
        ListEmptyComponent={<Text>No rooms found</Text>}
      />
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate("BookRoom")}>
        <Text style={{color:"#fff"}}>Book</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  room:{padding:12,borderWidth:1,borderColor:"#eee",borderRadius:8,marginBottom:10},
  fab:{position:"absolute",right:16,bottom:16,backgroundColor:"#0077cc",padding:12,borderRadius:30}
});
