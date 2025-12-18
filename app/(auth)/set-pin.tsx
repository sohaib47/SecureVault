import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

const PIN_KEY = "sv_pin";

export default function SetPinScreen() {
  const { mode } = useLocalSearchParams<{ mode?: string }>(); // "change" or undefined
  const isChange = mode === "change";

  const [pin, setPin] = useState("");

  useEffect(() => {
    // If change mode, we might navigate from settings; keep same UI.
  }, []);

  const onContinue = async () => {
    if (pin.length !== 4 || !/^\d{4}$/.test(pin)) {
      Alert.alert("Invalid PIN", "PIN must be exactly 4 digits.");
      return;
    }

    // Go to confirm screen with the pin and pass mode
    router.push({
      pathname: "/(auth)/confirm-pin",
      params: { pin, mode: isChange ? "change" : "create" },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{isChange ? "Change PIN" : "Create a 4-digit PIN"}</Text>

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

      <Pressable style={styles.button} onPress={onContinue}>
        <Text style={styles.buttonText}>Continue</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 20, color: "#111" },
  input: {
    borderWidth: 1, borderColor: "#ccc", padding: 14, borderRadius: 12,
    fontSize: 22, letterSpacing: 8, textAlign: "center", width: "70%", marginBottom: 20,
    backgroundColor: "#fff",
  },
  button: { backgroundColor: "#111", paddingVertical: 14, borderRadius: 12, width: "70%" },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "600", fontSize: 16 },
});
