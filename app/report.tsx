import { Picker } from "@react-native-picker/picker";
import * as ImagePicker from "expo-image-picker";
import * as Location from 'expo-location';
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { WebView } from 'react-native-webview';


const Report = () => {
  const router = useRouter();

  const [image, setImage] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [locationn, setlocationn] = useState("");
  const [problemType, setProblemType] = useState("Waste");
  const [location, setLocation] = useState({
    latitude: 23.3441,
    longitude: 85.3096,
  });
  const [mapUri, setMapUri] = useState(`https://www.openstreetmap.org/?mlat=${location.latitude}&mlon=${location.longitude}&layers=O#map=15/${location.latitude}/${location.longitude}`);

  // Request permission and pick image from device
  const pickImage = async () => {
    // Ask for permission
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      Alert.alert("Permission required", "Permission to access media library is required!");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      base64: true,
    });

    if (!result.canceled) {
      // Type assertion to ImagePicker.ImagePickerSuccessResult
      const successResult = result as ImagePicker.ImagePickerSuccessResult;
      setImage(successResult.assets[0].uri);
      setImageBase64(successResult.assets[0].base64 || null);
    }
  };

  // Handle map click message from WebView
  const handleMapMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.lat && data.lng) {
        setLocation({ latitude: data.lat, longitude: data.lng });
        setMapUri(`https://www.openstreetmap.org/?mlat=${data.lat}&mlon=${data.lng}&layers=O#map=15/${data.lat}/${data.lng}`);
      }
    } catch (error) {
      console.error('Error parsing map message:', error);
    }
  };

  // Mark current location
  const markCurrentLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission denied', 'Permission to access location was denied');
      return;
    }
    let locationResult = await Location.getCurrentPositionAsync({});
    const { latitude, longitude } = locationResult.coords;
    setLocation({ latitude, longitude });
    setMapUri(`https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}&layers=O#map=15/${latitude}/${longitude}`);
  };



  // Handle submit button press
  const onSubmit = async () => {
    try {
      const userId = "anonymous"; // Replace with actual user ID from AuthContext if available

      const reportData = {
        description,
        problemType,
        location,
        locationn,
        imageBase64: imageBase64,
        userId,
      };

      const response = await fetch('http://172.20.10.8:5000/api/reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reportData),
      });

      if (response.ok) {
        Alert.alert('Report Submitted', 'Your report has been submitted successfully.');
        // Optionally clear form or navigate
      } else {
        Alert.alert('Submission Failed', 'Failed to submit report.');
      }
    } catch (error) {
      console.error('Error submitting report:', error);
      Alert.alert('Error', 'An error occurred while submitting the report.');
    }
  };

  return (
    
    
      <KeyboardAvoidingView style={styles.gradientContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Submit a Report</Text>

        <TouchableOpacity style={styles.imageUpload} onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.uploadedImage} />
          ) : (
             <Text style={styles.uploadText}>Tap to Upload Photo</Text>
            

          )}
        </TouchableOpacity>
 <Text style={styles.label}>Please describe the issue...</Text>
        <TextInput
          style={styles.descriptionInput}
          placeholder="Please describe the issue..."
          multiline
          value={description}
          onChangeText={setDescription}
        />

        <Text style={styles.label}>Problem Type</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={problemType}
            onValueChange={(itemValue: string) => {
              console.log("Picker value changed to:", itemValue);
              setProblemType(itemValue);
            }}
          >
            <Picker.Item label="Waste" value="Waste" />
            <Picker.Item label="Electricity" value="Electricity" />
            <Picker.Item label="Roads" value="Roads" />
            <Picker.Item label="Water" value="Water" />
            <Picker.Item label="Accidents" value="Accidents" />
          </Picker>
        </View>



         <Text style={styles.label}>Location | Landmark (pincode) : </Text>
        <TextInput
          style={styles.descriptionInput}
          placeholder="Area, street no."
          multiline
          value={locationn}
          onChangeText={setlocationn}
        />
                 <Text style={styles.label}>Choose from map:</Text>

{/* Live coordinates display */}
{/* <Text style={styles.coordText}>
  Latitude: {location.latitude.toFixed(5)} | Longitude: {location.longitude.toFixed(5)}
</Text> */}

{/* Map */}
<View style={styles.mapContainer}>
        <WebView
          source={{ uri: mapUri }}
          style={styles.webview}
          onMessage={handleMapMessage}
          injectedJavaScript={`
            setTimeout(() => {
              const map = document.getElementById('map');
              if (map && map._leaflet) {
                map._leaflet.on('click', function(e) {
                  const lat = e.latlng.lat;
                  const lng = e.latlng.lng;
                  window.ReactNativeWebView.postMessage(JSON.stringify({lat, lng}));
                });
              }
            }, 2000);
            true;
          `}
        />
</View>

<View style={styles.buttonRow}>
  <TouchableOpacity style={styles.locationButton} onPress={markCurrentLocation}>
    <Text style={styles.locationButtonText}>Mark Current Location</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.confirmButton} onPress={() => Alert.alert('Location Confirmed', `Lat: ${location.latitude}, Lng: ${location.longitude}`)}>
    <Text style={styles.confirmButtonText}>Confirm Location</Text>
  </TouchableOpacity>
</View>

        {/* <Text style={styles.label}>Location</Text>
        <View style={styles.map}>
          <Text style={styles.mapText}>Map placeholder - Location: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}</Text>
        </View> */}

        <TouchableOpacity style={styles.submitButton} onPress={onSubmit}>
          <Text style={styles.submitButtonText}>Submit Report</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Back to Dashboard</Text>
        </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradientContainer: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    flexGrow: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#11182", // neutral dark text
    marginBottom: 15,
    textAlign: "center",
    marginTop: 20,
  },
  imageUpload: {
    height: 200,
    borderWidth: 1,
    borderColor: "#D1D5DB", // neutral border
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    backgroundColor: "#BDD2D9", // neutral background
  },
  uploadText: {
    color: "#6B7280", // neutral text
    fontSize: 16,
   // backgroundBlendMode: ,
    borderRadius:20,

  },
  uploadedImage: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },
  descriptionInput: {
    height: 60,
    backgroundColor: "#FFFFFF", // white background
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    marginBottom: 15,
    textAlignVertical: "center",
    borderWidth: 1,
    borderColor: "#D1D5DB", // neutral border
    color: "#000", // neutral text
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 5,
    height: 20,
    color: "", // neutral muted text
  },
  pickerContainer: {
    backgroundColor: "#111827", // dark neutral background
    borderRadius: 8,
    marginBottom: 15,
  },
  
  mapContainer: {
    height: 500,
    borderRadius: 8,
    marginBottom: 20,
    
  },
  webview: {
    
    flex: 1,
  },
  mapText: {
    color: "#111827", // neutral text
    fontSize: 14,
    fontWeight: "600",
  },
  submitButton: {
    backgroundColor: "#000", // neutral gray button (replacing blue)
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
    marginTop:15,
  },
  submitButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  backButton: {
    backgroundColor: "#000", // neutral gray button
    padding: 12,
    borderRadius: 8,
    opacity:0.5,
    alignItems: "center",
  },
  backButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  locationButton: {
    backgroundColor: "#10B981", // green button
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 0,
    flex: 1,
    marginRight: 10,
  },
  locationButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  confirmButton: {
    backgroundColor: "#F59E0B", // amber button
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 0,
    flex: 1,
  },
  confirmButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

export default Report;
