import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { getEmail } from "../utils/authStorage";
import { sendOtpEmail } from "../utils/emailService"; // 👈 import your EmailJS helper

export default function ForgotPinScreen() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<1 | 2>(1);
  const [loading, setLoading] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState(""); // store OTP locally to verify later

  // STEP 1: send the OTP email
  const sendOtp = async () => {
    const savedEmail = (await getEmail()) || "";
    if (!email.includes("@")) return Alert.alert("Invalid", "Enter a valid email address.");
    if (!savedEmail) return Alert.alert("Not Set", "No email registered on this device.");
    if (email.trim().toLowerCase() !== savedEmail.trim().toLowerCase())
      return Alert.alert("Mismatch", "This email is not registered for this device.");

    // generate 6-digit OTP
    const code = Math.floor(100000 + Math.random() * 900000).toString();

    try {
      setLoading(true);
      // use EmailJS helper to send real email
      const sent = await sendOtpEmail(email, code);
      if (sent) {
        setGeneratedOtp(code); // store OTP locally for comparison
        Alert.alert("OTP Sent", "Check your inbox for your 6-digit code.");
        setStep(2);
      } else {
        Alert.alert("Error", "Failed to send OTP. Try again later.");
      }
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Something went wrong while sending the OTP.");
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: verify the OTP entered by the user
  const verifyOtp = async () => {
    if (otp.length !== 6) return Alert.alert("Invalid", "Enter the 6-digit code.");
    if (otp.trim() === generatedOtp.trim()) {
      Alert.alert("Verified", "Email verified successfully. Create a new PIN.");
      router.replace({ pathname: "/(auth)/set-pin", params: { mode: "reset" } });
    } else {
      Alert.alert("Incorrect", "OTP code does not match. Try again.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Forgot PIN</Text>

      {step === 1 ? (
        <>
          <Text style={styles.subtitle}>Enter your registered email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />
          <Pressable
            style={[styles.btn, loading && { opacity: 0.6 }]}
            onPress={sendOtp}
            disabled={loading}
          >
            <Text style={styles.btnText}>
              {loading ? "Sending..." : "Send OTP"}
            </Text>
          </Pressable>
        </>
      ) : (
        <>
          <Text style={styles.subtitle}>Enter the 6-digit OTP</Text>
          <TextInput
            value={otp}
            onChangeText={(t) => setOtp(t.replace(/\D/g, "").slice(0, 6))}
            placeholder="123456"
            placeholderTextColor="#999"
            keyboardType="number-pad"
            maxLength={6}
            style={styles.input}
          />
          <Pressable
            style={[styles.btn, loading && { opacity: 0.6 }]}
            onPress={verifyOtp}
            disabled={loading}
          >
            <Text style={styles.btnText}>
              {loading ? "Verifying..." : "Verify OTP"}
            </Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0C0E14",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#FFD93D",
    marginBottom: 20,
  },
  subtitle: {
    color: "#aaa",
    textAlign: "center",
    marginBottom: 20,
    fontSize: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: "#333",
    backgroundColor: "#1A1D27",
    color: "#fff",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    width: "85%",
    marginBottom: 20,
  },
  btn: {
    backgroundColor: "#FFD93D",
    paddingVertical: 14,
    borderRadius: 12,
    width: "85%",
  },
  btnText: {
    color: "#111",
    fontWeight: "700",
    textAlign: "center",
    fontSize: 16,
  },
});
