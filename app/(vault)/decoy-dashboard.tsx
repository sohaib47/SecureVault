// app/(vault)/decoy-dashboard.tsx
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity
} from "react-native";

const DECOY_FILES_KEY = "decoy_files";

export default function DecoyDashboard() {
  const [files, setFiles] = useState<any[]>([]);

  const defaultFiles = [
    {
      id: "1",
      name: "Bank_Statement_2024.pdf",
      content:
        "Monthly Statement\nBalance: $23,450.25\nLast Transaction: Grocery Store - $42.90\nStatus: Active",
    },
    {
      id: "2",
      name: "ID_Documents.zip",
      content: "Scanned ID Card\nPassport Copy\nDriving License",
    },
    {
      id: "3",
      name: "Passwords.txt",
      content:
        "Gmail: ********\nInstagram: ********\nFacebook: ********\nWiFi: ********",
    },
  ];

  useEffect(() => {
    loadFiles();
  }, []);

  const loadFiles = async () => {
    const saved = await AsyncStorage.getItem(DECOY_FILES_KEY);
    if (saved) {
      setFiles(JSON.parse(saved));
    } else {
      setFiles(defaultFiles);
      await AsyncStorage.setItem(DECOY_FILES_KEY, JSON.stringify(defaultFiles));
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>📁 My Vault</Text>

      {/* Existing files */}
      {files.map((file) => (
        <TouchableOpacity
          key={file.id}
          style={styles.fileCard}
          onPress={() =>
            router.push(`/(vault)/decoy-file-viewer?id=${file.id}`)
          }
        >
          <Ionicons name="document-text-outline" size={24} color="#FFD93D" />
          <Text style={styles.filename}>{file.name}</Text>
        </TouchableOpacity>
      ))}

      {/* ADD NEW FILE */}
      <TouchableOpacity
        style={styles.addFileCard}
        onPress={() => router.push(`/(vault)/decoy-file-viewer?id=new`)}
      >
        <Ionicons name="add-circle-outline" size={26} color="#FFD93D" />
        <Text style={styles.addFileText}>Add New File</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#0C0E14",
    minHeight: "100%",
  },
  header: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "700",
    marginBottom: 20,
  },
  fileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1D27",
    padding: 14,
    borderRadius: 12,
    marginBottom: 14,
  },
  filename: {
    color: "#fff",
    marginLeft: 10,
    fontSize: 16,
  },
  addFileCard: {
    flexDirection: "row",
    backgroundColor: "#1A1D27",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#FFD93D",
  },
  addFileText: {
    color: "#FFD93D",
    marginLeft: 10,
    fontSize: 16,
    fontWeight: "700",
  },
});
