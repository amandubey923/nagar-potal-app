// app/index.tsx
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  MaterialCommunityIcons,
  Ionicons,
} from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Video } from "expo-av";
import { useRouter } from "expo-router";
import ProtectedRoute from "./components/ProtectedRoute";


// card width calculation
const CARD_WIDTH = (Dimensions.get("window").width - 56) / 3;

// department list
const departments = [
  {
    id: "1",
    name: "Electricity",
    icon: (
      <MaterialCommunityIcons
        name="lightning-bolt-circle"
        size={40}
        color="#fff"
      />
    ),
    color: "#ff9100",
  },
  {
    id: "2",
    name: "Sanitation",
    icon: (
      <MaterialCommunityIcons name="trash-can" size={40} color="#fff" />
    ),
    color: "#4caf50",
  },
  {
    id: "3",
    name: "Roads",
    icon: (
      <MaterialCommunityIcons name="car-multiple" size={40} color="#fff" />
    ),
    color: "#1e88e5",
  },
  {
    id: "4",
    name: "Water",
    icon: (
      <MaterialCommunityIcons name="water-outline" size={40} color="#fff" />
    ),
    color: "#00bcd4",
  },
  {
    id: "5",
    name: "Parks",
    icon: (
      <MaterialCommunityIcons name="nature-people" size={40} color="#fff" />
    ),
    color: "#388e3c",
  },
  {
    id: "7",
    name: "Drainage",
    icon: (
      <MaterialCommunityIcons name="pipe-valve" size={40} color="#fff" />
    ),
    color: "#6d4c41",
  },
  {
    id: "8",
    name: "Streetlights",
    icon: (
      <MaterialCommunityIcons
        name="lightbulb-on-outline"
        size={40}
        color="#fff"
      />
    ),
    color: "#ffca28",
  },
  {
    id: "9",
    name: "Fire Dept",
    icon: (
      <MaterialCommunityIcons name="fire-truck" size={40} color="#fff" />
    ),
    color: "#e53935",
  },
  {
    id: "10",
    name: "Public Transport",
    icon: <MaterialCommunityIcons name="bus" size={40} color="#fff" />,
    color: "#009688",
  },
  {
    id: "11",
    name: "Animal Control",
    icon: <MaterialCommunityIcons name="dog" size={40} color="#fff" />,
    color: "#795548",
  },
  {
    id: "12",
    name: "Waste Management",
    icon: <MaterialCommunityIcons name="recycle" size={40} color="#fff" />,
    color: "#43a047",
  },
  {
    id: "13",
    name: "Street Vendors",
    icon: <MaterialCommunityIcons name="storefront" size={40} color="#fff" />,
    color: "#f4511e",
  },
  {
    id: "17",
    name: "Vandalism",
    icon: <MaterialCommunityIcons name="spray" size={40} color="#fff" />,
    color: "#673ab7",
  },
  {
    id: "18",
    name: "Tree Cutting",
    icon: (
      <MaterialCommunityIcons name="tree-outline" size={40} color="#fff" />
    ),
    color: "#2e7d32",
  },
  {
    id: "19",
    name: "Potholes",
    icon: (
      <MaterialCommunityIcons name="road-variant" size={40} color="#fff" />
    ),
    color: "#5d4037",
  },
];

function DashboardContent() {
  const router = useRouter();
  const photos = [
    require("../assets/images/image1.png"),
    require("../assets/images/image2.png"),
    require("../assets/images/image3.png"),
    require("../assets/images/image4.png"),
  ];

  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [buttonPressed, setButtonPressed] = useState(false);
  const borderAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhotoIndex(
        (prevIndex) => (prevIndex + 1) % photos.length
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    Animated.loop(
      Animated.timing(borderAnimation, {
        toValue: 1,
        duration: 4000,
        useNativeDriver: false,
      })
    ).start();
  }, [borderAnimation]);

  return (
    <LinearGradient
      colors={["#ccffcc", "#ffcccc"]}
      start={{ x: 1, y: 1 }}
      end={{ x: 0, y: 0 }}
      style={{ flex: 1 }}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        {/* Title Section */}
        <Text style={styles.title}>Nagar Sahayata</Text>
        <Text style={styles.subtitle}>Mera Bharat Mahan!</Text>

        {/* Rotating Photos */}
        <View style={styles.photoContainer}>
          <Image
            source={photos[currentPhotoIndex]}
            style={styles.photo}
          />
        </View>

        {/* Info Card + Report Button */}
        <View style={styles.card}>
          <Text style={styles.me}>
            You could REPORT any kind of public disputes
            challenged in your area.
          </Text>
          <Text style={styles.me}>
            Every report you make helps create cleaner, safer,
            and better neighborhoods. Together, we can transform
            our cities!
          </Text>

          <View style={styles.buttonContainer}>
            <LinearGradient
              colors={["#000", "#ff99cc"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={styles.backButton}
            >
              <TouchableOpacity
                style={styles.buttonTouchable}
                onPress={() => router.push("/report")}
                onPressIn={() => setButtonPressed(true)}
                onPressOut={() => setButtonPressed(false)}
              >
                <Text
                  style={[
                    styles.backButtonText,
                    buttonPressed && { color: "#E0E0E0" },
                  ]}
                >
                  🚨 Report an Issue
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>

        {/* Department Overview Grid */}
        <Text style={styles.heading}>Department Overview</Text>
        <View style={styles.grid}>
          {departments.map((dept) => (
            <View
              key={dept.id}
              style={[styles.deptCard, { backgroundColor: dept.color }]}
            >
              {dept.icon}
              <Text style={styles.deptName}>{dept.name}</Text>
            </View>
          ))}
        </View>

        {/* Video Section */}
        <Text style={styles.heading}>Nagar Sahayata Tutoria</Text>
        <View style={styles.videoContainer}>
          <Video
            source={require("../assets/nagarsahaytavideo.mp4")}
            style={styles.video}
            useNativeControls={isVideoPlaying}
            shouldPlay={isVideoPlaying}
            isLooping={true}
          />
          {!isVideoPlaying && (
            <TouchableOpacity
              style={styles.playButton}
              onPress={() => setIsVideoPlaying(true)}
            >
              <Ionicons name="play-circle" size={60} color="white" />
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

export const unstable_settings = {
  headerShown: false,
};

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
  },
  scrollContent: {
    padding: 20,
    flexGrow: 1,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
    textAlign: "center",
    marginTop: 2,
  },
  subtitle: {
    fontSize: 18,
    color: "#666",
    marginBottom: 10,
    textAlign: "center",
  },
  photoContainer: {
    height: 220,
    marginBottom: 20,
    borderRadius: 12,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  photo: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    width: "100%",
    borderRadius: 12,
    shadowColor: "#000",
    shadowRadius: 3.84,
    elevation: 5,
    marginBottom: 15,
  },
  me: {
    fontSize: 16,
    color: "#666",
    marginBottom: 10,
    textAlign: "center",
  },
  backButton: {
    padding: 15,
    width: 200,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonTouchable: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  backButtonText: {
    color: "white",
    fontSize: 17,
    fontWeight: "700",
  },
  buttonContainer: {
    alignItems: "center",
    marginTop: 5,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 16,
    textAlign: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    height:600,
    
  },
  deptCard: {
    width: CARD_WIDTH,
    aspectRatio: 1,
    borderRadius: 12,
    marginBottom: 28,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  deptName: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 6,
    textAlign: "center",
  },
  videoContainer: {
    height: 200,
    borderRadius: 12,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  video: {
    width: "100%",
    height: "100%",
  },
  playButton: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [{ translateX: -30 }, { translateY: -30 }],
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    borderRadius: 30,
    padding: 10,
  },
});
