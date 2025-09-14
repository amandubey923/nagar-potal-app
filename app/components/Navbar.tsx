import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Modal, SafeAreaView, Alert, StatusBar, Platform, useWindowDimensions } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { useAuth } from "../contexts/AuthContext";

export default function Navbar() {
  const router = useRouter();
  const { user } = useAuth();
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);
  const { width } = useWindowDimensions();

  const toggleSidebar = () => {
    setIsSidebarVisible(!isSidebarVisible);
  };

  const navigateTo = (path: string) => {
    router.push(path as any);
    setIsSidebarVisible(false);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      Alert.alert("Success", "Logged out successfully!");
      router.replace("/");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  const menuItems = [
    { name: "Home", path: "/", icon: "home" },
     { name: "Myreports", path: "/Myreports", icon: "apps" },
    { name: "About", path: "/about", icon: "information-circle" },
    { name: "Contact", path: "/contact", icon: "mail" },
   
  ];

  const styles = StyleSheet.create({
    safeArea: {
      backgroundColor: "white",
      paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    },
    navbar: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: "white",
      paddingHorizontal: width * 0.04,
      paddingVertical: width * 0.03,
      borderBottomWidth: 1,
      borderBottomColor: "#e0e0e0",
      elevation: 4,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
    },
    menuButton: {
      padding: width * 0.02,
    },
    navItem: {
      paddingHorizontal: width * 0.03,
      paddingVertical: width * 0.015,
      borderRadius: 20,
      backgroundColor: "#f0f0f0",
    },
    navText: {
      fontSize: width * 0.035,
      fontWeight: "600",
      color: "#333",
    },
    sidebarOverlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
    sidebarContainer: {
      flex: 1,
      width: "75%",
    },
    sidebar: {
      flex: 1,
      backgroundColor: "white",
      padding: width * 0.05,
    },
    sidebarHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: width * 0.07,
      paddingBottom: width * 0.035,
      borderBottomWidth: 1,
      borderBottomColor: "#e0e0e0",
    },
    sidebarTitle: {
      fontSize: width * 0.05,
      fontWeight: "bold",
      color: "#333",
    },
    menuItem: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: width * 0.035,
      borderBottomWidth: 1,
      borderBottomColor: "#f0f0f0",
    },
    menuIcon: {
      marginRight: width * 0.035,
      width: 24,
    },
    menuText: {
      fontSize: width * 0.04,
      color: "#333",
    },
    logoutItem: {
      marginTop: width * 0.07,
      borderTopWidth: 1,
      borderTopColor: "#e0e0e0",
      paddingTop: width * 0.07,
    },
    logoutText: {
      color: "#ff3b30",
      fontWeight: "600",
    },
  });

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.navbar}>
          {/* Three dots menu button */}
          <TouchableOpacity onPress={toggleSidebar} style={styles.menuButton}>
            <Ionicons name="ellipsis-horizontal" size={24} color="#333" />
          </TouchableOpacity>

          {/* Work Section */}
          <TouchableOpacity 
            style={styles.navItem}
            onPress={() => router.push("/work" as any)}
          >
            <Text style={styles.navText} >Near by reports 📌 </Text>
          </TouchableOpacity>

          {/* Profile Section */}
          <TouchableOpacity 
            style={styles.navItem}
            onPress={() => router.push("/profile" as any)}
          >
            <Text style={styles.navText}>Profile</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Sidebar Modal */}
      <Modal
        visible={isSidebarVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={toggleSidebar}
      >
        <TouchableOpacity 
          style={styles.sidebarOverlay}
          activeOpacity={1}
          onPress={toggleSidebar}
        >
          <SafeAreaView style={styles.sidebarContainer}>
            <View style={styles.sidebar}>
              <View style={styles.sidebarHeader}>
                <Text style={styles.sidebarTitle}>Menu</Text>
                <TouchableOpacity onPress={toggleSidebar}>
                  <Ionicons name="close" size={24} color="#333" />
                </TouchableOpacity>
              </View>

              {menuItems.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.menuItem}
                  onPress={() => navigateTo(item.path)}
                >
                  <Ionicons name={item.icon as any} size={20} color="#333" style={styles.menuIcon} />
                  <Text style={styles.menuText}>{item.name}</Text>
                </TouchableOpacity>
              ))}
              
              {user && (
                <TouchableOpacity
                  style={[styles.menuItem, styles.logoutItem]}
                  onPress={handleLogout}
                >
                  <Ionicons name="log-out-outline" size={20} color="#ff3b30" style={styles.menuIcon} />
                  <Text style={[styles.menuText, styles.logoutText]}>Logout</Text>
                </TouchableOpacity>
              )}
            </View>
          </SafeAreaView>
        </TouchableOpacity>
      </Modal>
    </>
  );
}


