import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔒 SecureVault Dashboard</Text>
      <Text style={styles.subtitle}>
        Your personal privacy center — manage, protect, and monitor your vault.
      </Text>

      {/* Hidden Files */}
      <Pressable
        style={styles.card}
        onPress={() => router.push(`/(vault)/hidden-files`)}
      >
        <Ionicons name="folder" size={30} color="#FFD93D" />
        <View style={styles.cardTextBox}>
          <Text style={styles.cardTitle}>Hidden Files</Text>
          <Text style={styles.cardDesc}>
            Store private photos & videos securely
          </Text>
        </View>
      </Pressable>

      {/* Intruder Log */}
      <Pressable
        style={styles.card}
        onPress={() => router.push(`/(vault)/intruder-log`)}
      >
        <Ionicons name="warning" size={30} color="#FF5E5E" />
        <View style={styles.cardTextBox}>
          <Text style={styles.cardTitle}>Intruder Log</Text>
          <Text style={styles.cardDesc}>
            View intruder selfies & access attempts
          </Text>
        </View>
      </Pressable>

      {/* Decoy Vault */}
      <Pressable
        style={styles.card}
        onPress={() => router.push(`/(vault)/decoy-dashboard`)}
      >
        <Ionicons name="shield" size={30} color="#8EA7E9" />
        <View style={styles.cardTextBox}>
          <Text style={styles.cardTitle}>Decoy Vault</Text>
          <Text style={styles.cardDesc}>
            A fake vault for extra protection
          </Text>
        </View>
      </Pressable>

      {/* Settings */}
      <Pressable
        style={styles.card}
        onPress={() => router.push(`/(vault)/settings`)}
      >
        <Ionicons name="settings" size={30} color="#00ADB5" />
        <View style={styles.cardTextBox}>
          <Text style={styles.cardTitle}>Settings</Text>
          <Text style={styles.cardDesc}>
            Change PIN, enable Stealth Mode, and more
          </Text>
        </View>
      </Pressable>

      {/* Lock Vault */}
      <Pressable
        style={styles.lockButton}
        onPress={() => router.replace(`/(vault)/enter-pin`)}
      >
        <Text style={styles.lockText}>Lock Vault</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0C0E14",
    padding: 24,
    justifyContent: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#fff",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    textAlign: "center",
    color: "#aaa",
    fontSize: 14,
    marginBottom: 32,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
    backgroundColor: "#1A1D27",
    padding: 18,
    borderRadius: 14,
    marginBottom: 16,
  },
  cardTextBox: {
    flexShrink: 1,
  },
  cardTitle: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
  cardDesc: {
    color: "#888",
    fontSize: 13,
  },
  lockButton: {
    backgroundColor: "#FF4B4B",
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 36,
  },
  lockText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "700",
  },
});
