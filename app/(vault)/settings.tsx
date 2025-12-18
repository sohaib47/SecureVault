import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { removePin, saveHashedPin, verifyPin } from "../utils/authStorage";

export default function SettingsScreen() {
  const [step, setStep] = useState<"menu" | "verify" | "change" | "confirmDelete">("menu");
  const [current, setCurrent] = useState("");
  const [newPin, setNewPin] = useState("");

  const verifyCurrent = async () => {
    const ok = await verifyPin(current);
    if (ok) {
      setStep("change");
      setCurrent("");
    } else {
      Alert.alert("Incorrect", "Current PIN is incorrect.");
    }
  };

  const saveNewPinHandler = async () => {
    if (newPin.length !== 4) {
      Alert.alert("Invalid", "New PIN must be exactly 4 digits.");
      return;
    }
    await saveHashedPin(newPin);
    Alert.alert("Success", "PIN updated successfully.");
    setStep("menu");
    setNewPin("");
  };

  const deleteVault = async () => {
    await removePin();
    Alert.alert("Vault Reset", "All vault data and PIN deleted.");
    router.replace("/");
  };

  const goToDeleteStep = () => {
    setCurrent("");
    setStep("confirmDelete");
  };

  return (
    <View style={styles.container}>
      {step === "menu" && (
        <>
          <Text style={styles.title}>Settings</Text>

          <Pressable style={styles.card} onPress={() => setStep("verify")}>
            <Text style={styles.cardText}>Change PIN</Text>
          </Pressable>

          <Pressable style={styles.card} onPress={goToDeleteStep}>
            <Text style={[styles.cardText, { color: "#b00" }]}>Reset Vault (Delete PIN)</Text>
          </Pressable>
        </>
      )}

      {step === "verify" && (
        <>
          <Text style={styles.title}>Enter Current PIN</Text>
          <TextInput
            value={current}
            onChangeText={(t) => setCurrent(t.replace(/\D/g, "").slice(0, 4))}
            keyboardType="number-pad"
            secureTextEntry
            maxLength={4}
            style={styles.input}
            placeholder="••••"
            placeholderTextColor="#999"
          />
          <Pressable style={styles.btn} onPress={verifyCurrent}>
            <Text style={styles.btnText}>Verify</Text>
          </Pressable>
        </>
      )}

      {step === "change" && (
        <>
          <Text style={styles.title}>Enter New PIN</Text>
          <TextInput
            value={newPin}
            onChangeText={(t) => setNewPin(t.replace(/\D/g, "").slice(0, 4))}
            keyboardType="number-pad"
            secureTextEntry
            maxLength={4}
            style={styles.input}
            placeholder="••••"
            placeholderTextColor="#999"
          />
          <Pressable style={styles.btn} onPress={saveNewPinHandler}>
            <Text style={styles.btnText}>Save New PIN</Text>
          </Pressable>
        </>
      )}

      {step === "confirmDelete" && (
        <>
          <Text style={styles.title}>Reset Vault</Text>
          <Text style={{ marginBottom: 20, color: "#666", textAlign: "center" }}>
            Enter your current PIN to confirm deletion. This cannot be undone.
          </Text>

          <TextInput
            value={current}
            onChangeText={(t) => setCurrent(t.replace(/\D/g, "").slice(0, 4))}
            keyboardType="number-pad"
            secureTextEntry
            maxLength={4}
            style={styles.input}
            placeholder="••••"
            placeholderTextColor="#999"
          />

          <Pressable
            style={[styles.btn, { backgroundColor: "#b00" }]}
            onPress={async () => {
              const ok = await verifyPin(current);
              if (ok) {
                await deleteVault();
              } else {
                Alert.alert("Incorrect", "PIN incorrect. Cancelled.");
              }
            }}
          >
            <Text style={[styles.btnText, { color: "#fff" }]}>Delete Vault</Text>
          </Pressable>

          <Pressable
            style={[styles.btn, { marginTop: 10, backgroundColor: "#444" }]}
            onPress={() => setStep("menu")}
          >
            <Text style={[styles.btnText, { color: "#fff" }]}>Cancel</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 24, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "800", marginBottom: 20 },
  card: { backgroundColor: "#f3f3f3", padding: 18, width: "90%", borderRadius: 12, marginBottom: 12 },
  cardText: { fontSize: 16, fontWeight: "700" },
  input: {
    borderWidth: 1, borderColor: "#ddd", padding: 14, borderRadius: 12, width: "80%", fontSize: 18,
    marginBottom: 16, backgroundColor: "#fff", textAlign: "center",
  },
  btn: { backgroundColor: "#111", paddingVertical: 14, borderRadius: 12, width: "80%" },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "700" },
});
