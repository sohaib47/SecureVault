import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { verifyPin } from "../utils/authStorage";

export default function VerifyPinScreen() {
  const [pin, setPin] = useState("");

  const verifyPinHandler = async () => {
    try {
      const ok = await verifyPin(pin);
      if (!ok) {
        Alert.alert("Incorrect PIN", "The PIN you entered is wrong.");
        return;
      }
      Alert.alert("PIN verified", "Now create your new PIN.");
      router.replace("/(auth)/set-pin");
    } catch (err) {
      Alert.alert("Error", "Something went wrong while verifying your PIN.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify Current PIN</Text>
      <TextInput
        value={pin}
        onChangeText={(t) => setPin(t.replace(/\D/g, "").slice(0, 4))}
        keyboardType="number-pad"
        secureTextEntry
        maxLength={4}
        style={styles.input}
        placeholder="••••"
        placeholderTextColor="#999"
      />
      <Pressable style={styles.button} onPress={verifyPinHandler}>
        <Text style={styles.buttonText}>Verify</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 20, textAlign: "center", color: "#111" },
  input: {
    borderWidth: 1, borderColor: "#ccc", padding: 14, borderRadius: 12,
    fontSize: 22, letterSpacing: 8, textAlign: "center", width: "70%", marginBottom: 20,
    backgroundColor: "#fff", color: "#111",
  },
  button: { backgroundColor: "#111", paddingVertical: 14, borderRadius: 12, width: "70%" },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "600", fontSize: 16 },
});
