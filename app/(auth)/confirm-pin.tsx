import * as LocalAuthentication from "expo-local-authentication";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { saveHashedPin, setBiometricEnabled } from "../utils/authStorage";

export default function ConfirmPinScreen() {
  const { pin: initialPin, mode } = useLocalSearchParams<{
    pin?: string;
    mode?: string;
  }>();
  const [confirm, setConfirm] = useState("");

  const isChange = mode === "change";
  const pin = initialPin ?? "";

  const onSave = async () => {
    if (!pin) {
      Alert.alert("Error", "Invalid PIN. Please set your PIN again.");
      return;
    }

    if (confirm !== pin) {
      Alert.alert("Mismatch", "PINs do not match. Try again.");
      return;
    }

    await saveHashedPin(pin);

    // If user is just changing PIN, don't ask again for biometrics
    if (isChange) {
      Alert.alert("Success", "PIN changed successfully!");
      router.replace("/(vault)/dashboard");
      return;
    }

    // Ask user to enable biometric unlock (only when creating PIN)
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.isEnrolledAsync();

    if (hasHardware && enrolled) {
      Alert.alert(
        "Enable Biometric Unlock?",
        "Would you like to use fingerprint / Face ID to unlock SecureVault?",
        [
          {
            text: "Not now",
            onPress: () => {
              Alert.alert("Success", "PIN set successfully!");
              router.replace("/(vault)/dashboard");
            },
          },
          {
            text: "Yes",
            onPress: async () => {
              await setBiometricEnabled(true);
              Alert.alert("Success", "PIN & biometric unlock enabled!");
              router.replace("/(vault)/dashboard");
            },
          },
        ]
      );
    } else {
      Alert.alert("Success", "PIN set successfully!");
      router.replace("/(vault)/dashboard");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Confirm your PIN</Text>

      <TextInput
        value={confirm}
        onChangeText={(t) => setConfirm(t.replace(/\D/g, "").slice(0, 4))}
        keyboardType="number-pad"
        secureTextEntry
        maxLength={4}
        style={styles.input}
        placeholder="••••"
        placeholderTextColor="#999"
      />

      <Pressable
        style={[styles.btn, confirm.length !== 4 && { opacity: 0.5 }]}
        onPress={onSave}
        disabled={confirm.length !== 4}
      >
        <Text style={styles.btnText}>Save PIN</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 14,
    borderRadius: 12,
    fontSize: 22,
    letterSpacing: 8,
    textAlign: "center",
    width: "70%",
    marginBottom: 20,
    backgroundColor: "#fff",
  },
  btn: {
    backgroundColor: "#111",
    paddingVertical: 14,
    borderRadius: 12,
    width: "70%",
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },
});
