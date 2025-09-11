import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import api from "../utils/api";

export default function TimetableScreen() {
  const [timetable, setTimetable] = useState([]);

  useEffect(() => {
    fetchTimetable();
  }, []);

  const fetchTimetable = async () => {
    try {
      const res = await api.get("/timetable");
      setTimetable(res.data);
    } catch (err) {
      console.log("timetable err", err.message);
    }
  };

  return (
    <View style={{flex:1,padding:12}}>
      <FlatList
        data={timetable}
        keyExtractor={(item) => item._id || Math.random().toString()}
        renderItem={({item}) => (
          <View style={styles.row}>
            <Text style={styles.course}>{item.course} - {item.day}</Text>
            <Text>{item.timeSlot} • Room: {item.classroom} • {item.faculty}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>No timetable entries</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row:{padding:12,borderWidth:1,borderColor:"#eee",borderRadius:8,marginBottom:10},
  course:{fontWeight:"700"}
});
