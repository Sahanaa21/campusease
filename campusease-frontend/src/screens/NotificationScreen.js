import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import api from "../utils/api";

export default function NotificationScreen() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await api.get("/notifications");
      setNotes(res.data);
    } catch (err) {
      console.log("notes err", err.message);
    }
  };

  return (
    <View style={{flex:1,padding:12}}>
      <FlatList
        data={notes}
        keyExtractor={(item) => item._id || Math.random().toString()}
        renderItem={({item}) => (
          <View style={styles.note}>
            <Text style={{fontWeight:"700"}}>{item.message}</Text>
            <Text style={{fontSize:12,color:"#666"}}>{new Date(item.createdAt).toLocaleString()}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>No notifications</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  note:{padding:12,borderWidth:1,borderColor:"#eee",borderRadius:8,marginBottom:10}
});
