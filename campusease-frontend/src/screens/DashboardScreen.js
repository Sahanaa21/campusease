import React, { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "../utils/api";

export default function DashboardScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({ totalRooms:0, freeRooms:0 });

  useEffect(() => {
    (async () => {
      const u = JSON.parse(await AsyncStorage.getItem("user"));
      setUser(u);
      fetchStats();
    })();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get("/classrooms");
      const total = res.data.length;
      const free = res.data.filter(r => !r.isBooked).length;
      setStats({ totalRooms: total, freeRooms: free });
    } catch (err) {
      console.log("stats err", err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome{user ? `, ${user.name}` : ""}</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today's Quick Actions</Text>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Classrooms")}>
          <Text style={styles.btnText}>Check Free Classrooms</Text>
        </TouchableOpacity>
        {user?.role === "faculty" && (
          <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("BookRoom")}>
            <Text style={styles.btnText}>Book a Classroom</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Timetable")}>
          <Text style={styles.btnText}>My Timetable</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text>Total rooms: {stats.totalRooms}</Text>
        <Text>Free now: {stats.freeRooms}</Text>
      </View>

      <View style={{marginTop:12}}>
        <Button title="Faculty Locator" onPress={() => navigation.navigate("FacultyLocator")} />
        <View style={{height:8}} />
        <Button title="Notifications" onPress={() => navigation.navigate("Notifications")} />
        <View style={{height:8}} />
        <Button title="Profile" onPress={() => navigation.navigate("Profile")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:16},
  title:{fontSize:22,fontWeight:"700",marginBottom:12},
  card:{padding:12,borderRadius:8,backgroundColor:"#f8f8f8",marginBottom:10},
  cardTitle:{fontWeight:"700",marginBottom:8},
  btn:{backgroundColor:"#0077cc",padding:10,borderRadius:6,marginBottom:8},
  btnText:{color:"#fff",textAlign:"center",fontWeight:"600"}
});
