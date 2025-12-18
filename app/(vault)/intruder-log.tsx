// app/(vault)/intruder-log.tsx
import React, { useEffect, useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  clearIntruderLogs,
  getIntruderLogs,
  IntruderLog,
} from "../utils/intruder";

export default function IntruderLogScreen() {
  const [logs, setLogs] = useState<IntruderLog[]>([]);

  const loadLogs = async () => {
    const data = await getIntruderLogs();
    setLogs(data.reverse()); // newest first
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const deleteLogs = () => {
    Alert.alert(
      "Delete All Logs",
      "Are you sure you want to remove all intruder logs?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await clearIntruderLogs();
            await loadLogs();
          },
        },
      ]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🚨 Intruder Logs</Text>

      {logs.length > 0 && (
        <TouchableOpacity style={styles.deleteBtn} onPress={deleteLogs}>
          <Text style={styles.deleteText}>Delete All Logs</Text>
        </TouchableOpacity>
      )}

      {logs.length === 0 ? (
        <Text style={styles.empty}>No intruder attempts recorded.</Text>
      ) : (
        logs.map((item) => (
          <View key={item.id} style={styles.logCard}>
            {/* Selfie */}
            {item.selfieUri && (
              <>
                <Text style={styles.label}>Intruder Selfie</Text>
                <Image source={{ uri: item.selfieUri }} style={styles.image} />
              </>
            )}

            {/* Screenshot */}
            {item.screenshotUri && (
              <>
                <Text style={styles.label}>Screen Capture</Text>
                <Image
                  source={{ uri: item.screenshotUri }}
                  style={styles.screenshot}
                />
              </>
            )}

            <Text style={styles.time}>
              Time: {new Date(item.time).toLocaleString()}
            </Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
    backgroundColor: "#0C0E14",
    minHeight: "100%",
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 20,
  },
  empty: {
    color: "#888",
    marginTop: 20,
  },
  deleteBtn: {
    backgroundColor: "#FF4B4B",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  deleteText: {
    color: "#fff",
    fontWeight: "700",
  },
  logCard: {
    backgroundColor: "#1A1D27",
    padding: 14,
    borderRadius: 14,
    marginBottom: 25,
    width: "100%",
  },
  label: {
    color: "#FFD93D",
    fontWeight: "700",
    fontSize: 14,
    marginBottom: 6,
  },
  image: {
    width: "100%",
    height: 260,
    borderRadius: 12,
    marginBottom: 14,
  },
  screenshot: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    marginBottom: 14,
  },
  time: {
    color: "#aaa",
    fontSize: 12,
    marginTop: 4,
  },
});
