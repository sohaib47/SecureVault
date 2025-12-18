import AsyncStorage from "@react-native-async-storage/async-storage";
import { Video } from "expo-av";
import * as ImagePicker from "expo-image-picker";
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

const STORAGE_KEY = "hidden_media";

export default function HiddenFilesScreen() {
  const [mediaFiles, setMediaFiles] = useState<{ uri: string; type: string }[]>([]);

  // Load previously saved media
  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) setMediaFiles(JSON.parse(saved));
    })();
  }, []);

  const saveMedia = async (data: { uri: string; type: string }[]) => {
    setMediaFiles(data);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  const pickMedia = async (mediaType: "Images" | "Videos") => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission required", "Please allow gallery access.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes:
        mediaType === "Images"
          ? ImagePicker.MediaTypeOptions.Images
          : ImagePicker.MediaTypeOptions.Videos,
      allowsMultipleSelection: true,
      quality: 1,
    });

    if (!result.canceled) {
      const newFiles = result.assets.map((a) => ({
        uri: a.uri,
        type: mediaType,
      }));
      const updated = [...mediaFiles, ...newFiles];
      await saveMedia(updated);
    }
  };

  const deleteFile = async (uri: string) => {
    const updated = mediaFiles.filter((f) => f.uri !== uri);
    await saveMedia(updated);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>📁 Hidden Files</Text>
      <Text style={styles.subtitle}>
        Upload and store private photos or videos securely.
      </Text>

      <View style={styles.btnRow}>
        <TouchableOpacity
          style={styles.uploadBtn}
          onPress={() => pickMedia("Images")}
        >
          <Text style={styles.uploadText}>Upload Photo</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.uploadBtn}
          onPress={() => pickMedia("Videos")}
        >
          <Text style={styles.uploadText}>Upload Video</Text>
        </TouchableOpacity>
      </View>

      {mediaFiles.length === 0 && (
        <Text style={{ color: "#888", marginTop: 40 }}>
          No hidden files yet.
        </Text>
      )}

      {mediaFiles.map((file, index) => (
        <View key={index} style={styles.fileCard}>
          {file.type === "Images" ? (
            <Image source={{ uri: file.uri }} style={styles.image} />
          ) : (
            <Video
              source={{ uri: file.uri }}
              style={styles.video}
              useNativeControls
              resizeMode="contain"
              isLooping
            />
          )}

          <TouchableOpacity
            style={styles.deleteBtn}
            onPress={() => deleteFile(file.uri)}
          >
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#0C0E14",
  },
  title: { fontSize: 22, fontWeight: "800", color: "#fff", marginBottom: 8 },
  subtitle: { color: "#aaa", marginBottom: 20, textAlign: "center" },
  btnRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    marginBottom: 20,
  },
  uploadBtn: {
    backgroundColor: "#FFD93D",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
  },
  uploadText: { color: "#111", fontWeight: "700" },
  fileCard: {
    backgroundColor: "#1A1D27",
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: "center",
  },
  image: { width: 220, height: 220, borderRadius: 10 },
  video: { width: 250, height: 200, borderRadius: 10 },
  deleteBtn: {
    backgroundColor: "#FF4B4B",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  deleteText: { color: "#fff", fontWeight: "600" },
});
