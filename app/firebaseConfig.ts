import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyDzP0AW62JmCgOMCCLwxfLi6tTdgoS_Uc0",
  authDomain: "clean-city-25.firebaseapp.com",
  projectId: "clean-city-25",
  storageBucket: "clean-city-25.firebasestorage.app",
  messagingSenderId: "577733257631",
  appId: "1:577733257631:web:742c0a5be09bb5d07db5aa",
  measurementId: "G-XWC31BMP90"
};

const app = initializeApp(firebaseConfig);

const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export { app, auth };
export default firebaseConfig;
