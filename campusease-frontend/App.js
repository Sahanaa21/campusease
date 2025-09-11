import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { ActivityIndicator, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import LoginScreen from "./src/screens/LoginScreen";
import DashboardScreen from "./src/screens/DashboardScreen";
import ClassroomScreen from "./src/screens/ClassroomScreen";
import BookingScreen from "./src/screens/BookingScreen";
import TimetableScreen from "./src/screens/TimetableScreen";
import FacultyLocatorScreen from "./src/screens/FacultyLocatorScreen";
import NotificationScreen from "./src/screens/NotificationScreen";
import ProfileScreen from "./src/screens/ProfileScreen";

import api, { setAuthToken } from "./src/utils/api";

const Stack = createStackNavigator();

export default function App() {
  const [loading, setLoading] = useState(true);
  const [initialUser, setInitialUser] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const token = await AsyncStorage.getItem("token");
        const user = await AsyncStorage.getItem("user");
        if (token) setAuthToken(token);
        if (user) setInitialUser(JSON.parse(user));
      } catch (err) {
        console.log("startup err", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return (
    <View style={{flex:1,justifyContent:"center",alignItems:"center"}}><ActivityIndicator size="large" /></View>
  );

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={initialUser ? "Dashboard" : "Login"}>
        <Stack.Screen name="Login" component={LoginScreen} options={{headerShown:false}} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="Classrooms" component={ClassroomScreen} />
        <Stack.Screen name="BookRoom" component={BookingScreen} options={{title:"Book Classroom"}} />
        <Stack.Screen name="Timetable" component={TimetableScreen} />
        <Stack.Screen name="FacultyLocator" component={FacultyLocatorScreen} options={{title:"Faculty Locator"}} />
        <Stack.Screen name="Notifications" component={NotificationScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
