// app/(vault)/enter-pin.tsx
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as LocalAuthentication from "expo-local-authentication";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { captureScreen } from "react-native-view-shot";
import { isBiometricEnabled, verifyPin } from "../utils/authStorage";
import { saveIntruderShot } from "../utils/intruder";

const ATTEMPT_KEY = "wrong_attempts";

export default function EnterPinScreen() {
  const [pin, setPin] = useState("");
  const [biometricOn, setBiometricOn] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<any>(null);

  // Read attempts from storage
  const getAttempts = async () => {
    const saved = await AsyncStorage.getItem(ATTEMPT_KEY);
    return saved ? parseInt(saved) : 0;
  };

  // Save attempts
  const setAttempts = async (value: number) => {
    await AsyncStorage.setItem(ATTEMPT_KEY, value.toString());
  };

  // Reset attempts
  const resetAttempts = async () => {
    await AsyncStorage.setItem(ATTEMPT_KEY, "0");
  };

  // Ask for camera permission once
  useEffect(() => {
    if (permission?.granted === false) {
      requestPermission();
    }
  }, [permission]);

  // Auto biometric
  useEffect(() => {
    (async () => {
      const enabled = await isBiometricEnabled();
      if (!enabled) return;

      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const enrolled = await LocalAuthentication.isEnrolledAsync();

      if (hasHardware && enrolled) {
        setBiometricOn(true);

        const result = await LocalAuthentication.authenticateAsync({
          promptMessage: "Unlock SecureVault",
          fallbackLabel: "Use PIN",
        });

        if (result.success) {
          await resetAttempts();
          router.replace("/(vault)/dashboard");
        }
      }
    })();
  }, []);

  // Wrong PIN handler
  const handleWrongPin = async () => {
    const current = await getAttempts();
    const newAttempts = current + 1;
    await setAttempts(newAttempts);

    if (newAttempts < 3) {
      Alert.alert("Incorrect PIN", `Wrong attempt ${newAttempts}/3`);
      return;
    }

    // === THIRD WR0NG ATTEMPT ===
    let selfieUri: string | undefined;
    let screenshotUri: string | undefined;

    // Take selfie
    if (permission?.granted && cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync({
          quality: 0.4,
        });
        selfieUri = photo.uri;
      } catch (err) {
        console.log("Selfie failed:", err);
      }
    }

    // Screenshot
    try {
      screenshotUri = await captureScreen({
        format: "jpg",
        quality: 0.8,
      });
    } catch (err) {
      console.log("Screenshot failed:", err);
    }

    // Save intruder log
    await saveIntruderShot({ selfieUri, screenshotUri });

    Alert.alert("Access Blocked", "Too many failed attempts.");

    await resetAttempts();
    router.replace("/(vault)/decoy-dashboard");
  };

  const unlockWithPin = async () => {
    if (pin.length !== 4) {
      Alert.alert("Invalid", "PIN must be exactly 4 digits.");
      return;
    }

    const ok = await verifyPin(pin);
    if (!ok) {
      await handleWrongPin();
      return;
    }

    await resetAttempts();
    router.replace("/(vault)/dashboard");
  };

  const unlockWithBiometric = async () => {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Unlock with Fingerprint / Face ID",
      fallbackLabel: "Use PIN",
    });

    if (result.success) {
      await resetAttempts();
      router.replace("/(vault)/dashboard");
    }
  };

  return (
    <View style={styles.container}>

      {/* Hidden Camera */}
      {permission?.granted && (
        <CameraView
          ref={cameraRef}
          facing="front"
          style={styles.hiddenCamera}
        />
      )}

      <Text style={styles.heading}>Enter PIN</Text>

      <View style={styles.lockIconCircle}>
        <Ionicons name="lock-closed-outline" size={60} color="#000" />
      </View>

      <Text style={styles.appName}>SecureVault</Text>
      <Text style={styles.subtitle}>Your Personal Privacy Vault</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Enter PIN to Unlock</Text>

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

        <Pressable style={styles.mainButton} onPress={unlockWithPin}>
          <Text style={styles.mainButtonText}>Unlock</Text>
        </Pressable>

        {biometricOn && (
          <Pressable style={styles.bioButton} onPress={unlockWithBiometric}>
            <Ionicons name="finger-print" size={22} color="#000" />
            <Text style={styles.bioText}>Use Fingerprint / Face ID</Text>
          </Pressable>
        )}

        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.push("/(vault)/settings")}
        >
          <Text style={styles.secondaryText}>Reset / Change PIN</Text>
        </Pressable>

        <Pressable
          onPress={() => router.push("/(auth)/forgot-pin")}
          style={{ marginTop: 12 }}
        >
          <Text style={styles.forgotText}>Forgot PIN?</Text>
        </Pressable>

      </View>
    </View>
  );
}

// ========== STYLES ==========
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingHorizontal: 24,
    paddingTop: 40,
    alignItems: "center",
  },
  hiddenCamera: {
    position: "absolute",
    width: 2,
    height: 2,
    top: -500,
    left: -500,
    opacity: 0,
  },
  heading: { fontSize: 20, fontWeight: "700", alignSelf: "flex-start" },

  lockIconCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 2,
    borderColor: "#ddd",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
  },

  appName: { fontSize: 26, fontWeight: "800" },
  subtitle: { color: "#777", marginBottom: 20 },

  card: {
    width: "100%",
    backgroundColor: "#f5f5f5",
    borderRadius: 24,
    padding: 20,
    alignItems: "center",
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },

  input: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    width: "100%",
    paddingVertical: 12,
    paddingHorizontal: 12,
    textAlign: "center",
    fontSize: 22,
    letterSpacing: 8,
    marginBottom: 20,
  },

  mainButton: {
    backgroundColor: "#000",
    paddingVertical: 14,
    borderRadius: 12,
    width: "100%",
    marginBottom: 10,
  },

  mainButtonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },

  bioButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFD93D",
    paddingVertical: 10,
    borderRadius: 12,
    width: "100%",
    marginBottom: 10,
  },
  bioText: { marginLeft: 8, fontWeight: "700" },

  secondaryButton: {
    borderWidth: 1,
    borderColor: "#000",
    paddingVertical: 10,
    borderRadius: 12,
    width: "100%",
    marginTop: 6,
  },
  secondaryText: { textAlign: "center", fontWeight: "600" },

  forgotText: {
    color: "#e53935",
    fontWeight: "600",
  },
});
