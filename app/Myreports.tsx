import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity, Image } from "react-native";

interface Report {
  _id: string;
  description: string;
  problemType: string;
  location: {
    latitude: number;
    longitude: number;
  };
  locationn: string;
  imageUri: string;
  userId: string;
  timestamp: string;
}

export default function Myreports() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const userId = "anonymous"; // Replace with actual user ID from AuthContext if available
      const response = await fetch(`http://172.20.10.8:5000/api/reports?userId=${userId}`);

      if (response.ok) {
        const data = await response.json();
        setReports(data);
      } else {
        Alert.alert('Error', 'Failed to fetch reports.');
      }
    } catch (error) {
      console.error('Error fetching reports:', error);
      Alert.alert('Error', 'An error occurred while fetching reports.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>My Reports</Text>
        <Text style={styles.loadingText}>Loading reports...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>My Reports</Text>
      {reports.length === 0 ? (
        <Text style={styles.noReportsText}>No reports found.</Text>
      ) : (
        reports.map((report) => (
          <View key={report._id} style={styles.reportCard}>
            <Text style={styles.problemType}>{report.problemType}</Text>
            <Text style={styles.description}>{report.description}</Text>
            <Text style={styles.location}>
              Location: {report.location.latitude.toFixed(4)}, {report.location.longitude.toFixed(4)}
            </Text>
            {report.locationn && (
              <Text style={styles.locationn}>Landmark: {report.locationn}</Text>
            )}
            {report.imageUri && (
              <Image source={{ uri: report.imageUri }} style={styles.image} />
            )}
            <Text style={styles.timestamp}>Submitted on: {formatDate(report.timestamp)}</Text>
          </View>
        ))
      )}
      <TouchableOpacity style={styles.refreshButton} onPress={fetchReports}>
        <Text style={styles.refreshButtonText}>Refresh</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  loadingText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  noReportsText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginTop: 50,
  },
  reportCard: {
    backgroundColor: "#f9f9f9",
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  problemType: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#333",
  },
  description: {
    fontSize: 16,
    marginBottom: 10,
    color: "#555",
  },
  location: {
    fontSize: 14,
    marginBottom: 5,
    color: "#777",
  },
  locationn: {
    fontSize: 14,
    marginBottom: 10,
    color: "#777",
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 8,
    marginBottom: 10,
  },
  timestamp: {
    fontSize: 12,
    color: "#999",
    textAlign: "right",
  },
  refreshButton: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 40,
  },
  refreshButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
