import React, { useEffect, useState } from "react";
import { View, Text, Picker, TextInput, Button, StyleSheet } from "react-native";
import api from "../utils/api";

export default function BookingScreen({ navigation }) {
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState("");
  const [timeSlot, setTimeSlot] = useState("");

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const res = await api.get("/classrooms");
      setRooms(res.data);
      if (res.data.length) setSelectedRoom(res.data[0]._id);
    } catch (err) {
      console.log("fetch rooms", err.message);
    }
  };

  const createBooking = async () => {
    if (!selectedRoom || !timeSlot) return alert("Please select room and time slot.");
    try {
      const res = await api.post("/bookings", { classroomId: selectedRoom, timeSlot });
      alert("Booking requested. It will be marked booked locally; admin approval flow exists on backend.");
      navigation.goBack();
    } catch (err) {
      console.log("booking err", err.response?.data || err.message);
      alert("Failed to create booking.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Select Classroom</Text>
      <View style={styles.pickerBox}>
        {rooms.length ? (
          <Picker selectedValue={selectedRoom} onValueChange={(val) => setSelectedRoom(val)}>
            {rooms.map(r => <Picker.Item key={r._id} label={`${r.name} (${r.building}) - ${r.isBooked ? "Occupied" : "Free"}`} value={r._id} />)}
          </Picker>
        ) : <Text>No rooms</Text>}
      </View>

      <Text style={styles.label}>Time Slot (eg: 10:00-12:00)</Text>
      <TextInput style={styles.input} value={timeSlot} onChangeText={setTimeSlot} placeholder="Time slot" />

      <Button title="Request Booking" onPress={createBooking} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:12},
  label:{fontWeight:"700",marginBottom:6},
  pickerBox:{borderWidth:1,borderColor:"#ddd",borderRadius:6,marginBottom:12},
  input:{borderWidth:1,borderColor:"#ddd",padding:8,borderRadius:6,marginBottom:12}
});
