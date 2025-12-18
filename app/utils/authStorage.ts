import * as Crypto from "expo-crypto";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const PIN_KEY = "sv_pin_hash";
const EMAIL_KEY = "sv_email";
const BIOMETRIC_FLAG = "sv_biometric_enabled";

// Hash PIN using SHA-256
export async function hashPin(pin: string) {
  return Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, pin);
}

// Save PIN (Safe for Android + iOS)
export async function saveHashedPin(pin: string) {
  const hashed = await hashPin(pin);

  if (Platform.OS === "ios") {
    await SecureStore.setItemAsync(PIN_KEY, hashed, {
      keychainAccessible: SecureStore.ALWAYS_THIS_DEVICE_ONLY,
    });
  } else {
    await SecureStore.setItemAsync(PIN_KEY, hashed);
  }
}

// Verify PIN
export async function verifyPin(pin: string) {
  const stored = await SecureStore.getItemAsync(PIN_KEY);
  if (!stored) return false;

  const hashed = await hashPin(pin);
  return stored === hashed;
}

// Delete PIN
export async function removePin() {
  await SecureStore.deleteItemAsync(PIN_KEY);
}

// Save recovery email
export async function saveEmail(email: string) {
  if (Platform.OS === "ios") {
    await SecureStore.setItemAsync(EMAIL_KEY, email.toLowerCase(), {
      keychainAccessible: SecureStore.ALWAYS_THIS_DEVICE_ONLY,
    });
  } else {
    await SecureStore.setItemAsync(EMAIL_KEY, email.toLowerCase());
  }
}

// Get recovery email
export async function getEmail() {
  return SecureStore.getItemAsync(EMAIL_KEY);
}

// Save biometric flag
export async function setBiometricEnabled(on: boolean) {
  await SecureStore.setItemAsync(BIOMETRIC_FLAG, on ? "1" : "0");
}

// Read biometric flag
export async function isBiometricEnabled() {
  const v = await SecureStore.getItemAsync(BIOMETRIC_FLAG);
  return v === "1";
}
