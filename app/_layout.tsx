import { Stack } from "expo-router";
import './global.css';
import Navbar from './components/Navbar';
import { View, SafeAreaView } from "react-native";
import { AuthProvider, useAuth } from './contexts/AuthContext';

function LayoutContent() {
  const { user } = useAuth();
  
  return (
    <View style={{ flex: 1 }}>
      {user && <Navbar />}
      <SafeAreaView style={{ flex: 1 }}>
        <Stack screenOptions={{ headerShown: false }} />
      </SafeAreaView>
    </View>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <LayoutContent />
    </AuthProvider>
  );
}
