// src/utils/api.js
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

// ⚠️ Adjust this depending on your setup:
// - Expo Web: http://localhost:5000/api
// - Android Emulator: http://10.0.2.2:5000/api
// - Real Device: http://<your LAN IP>:5000/api
const BASE_URL = "http://192.168.0.117:5000/api";

const api = axios.create({
  baseURL: BASE_URL,
});

// Attach/remove token globally
export const setAuthToken = (token) => {
  if (token) api.defaults.headers.common["Authorization"] = token;
  else delete api.defaults.headers.common["Authorization"];
};

// Save token + user to AsyncStorage
export const saveAuth = async (token, user) => {
  await AsyncStorage.setItem("token", token);
  await AsyncStorage.setItem("user", JSON.stringify(user));
  setAuthToken(token);
};

// Clear saved token + user
export const clearAuth = async () => {
  await AsyncStorage.removeItem("token");
  await AsyncStorage.removeItem("user");
  setAuthToken(null);
};

export default api;
