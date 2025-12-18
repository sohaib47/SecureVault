// app/(vault)/decoy-file-viewer.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput
} from "react-native";

const DECOY_FILES_KEY = "decoy_files";

export default function DecoyFileViewer() {
  const { id } = useLocalSearchParams();
  const [file, setFile] = useState<any>(null);
  const [fileName, setFileName] = useState("");
  const [text, setText] = useState("");

  const isNew = id === "new";

  useEffect(() => {
    if (!isNew) loadFile();
  }, [id]);

  const loadFile = async () => {
    const stored = await AsyncStorage.getItem(DECOY_FILES_KEY);
    if (!stored) return;

    const files = JSON.parse(stored);
    const f = files.find((x: any) => x.id === id);

    if (f) {
      setFile(f);
      setFileName(f.name);
      setText(f.content);
    }
  };

  const saveChanges = async () => {
    const stored = await AsyncStorage.getItem(DECOY_FILES_KEY);
    let files = stored ? JSON.parse(stored) : [];

    if (isNew) {
      const newFile = {
        id: Date.now().toString(),
        name: fileName || "New_File.txt",
        content: text,
      };
      files.push(newFile);
    } else {
      const idx = files.findIndex((x: any) => x.id === id);
      if (idx !== -1) {
        files[idx].content = text;
      }
    }

    await AsyncStorage.setItem(DECOY_FILES_KEY, JSON.stringify(files));
    alert("Saved.");
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TextInput
        style={styles.filenameInput}
        placeholder="Enter file name"
        placeholderTextColor="#666"
        value={fileName}
        editable={isNew}
        onChangeText={setFileName}
      />

      <TextInput
        style={styles.textArea}
        value={text}
        onChangeText={setText}
        multiline
        textAlignVertical="top"
        placeholder="Write your file content..."
        placeholderTextColor="#666"
      />

      <Pressable style={styles.saveBtn} onPress={saveChanges}>
        <Text style={styles.saveText}>Save</Text>
      </Pressable>

      <Pressable style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>Back</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#0C0E14",
    minHeight: "100%",
  },
  filenameInput: {
    backgroundColor: "#1A1D27",
    color: "#fff",
    borderRadius: 10,
    padding: 12,
    fontSize: 18,
    marginBottom: 12,
  },
  textArea: {
    backgroundColor: "#1A1D27",
    color: "#fff",
    borderRadius: 10,
    padding: 12,
    height: 260,
    fontSize: 16,
    marginBottom: 20,
  },
  saveBtn: {
    backgroundColor: "#FFD93D",
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  saveText: {
    textAlign: "center",
    color: "#111",
    fontWeight: "700",
  },
  backBtn: {
    borderWidth: 1,
    borderColor: "#fff",
    paddingVertical: 12,
    borderRadius: 12,
  },
  backText: {
    textAlign: "center",
    color: "#fff",
    fontWeight: "600",
  },
});
