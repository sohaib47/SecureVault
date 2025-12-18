import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function Welcome() {
  return (
    <LinearGradient colors={["#0C0E14", "#1A1D27"]} style={styles.container}>
      {/* Logo and title */}
      <View style={styles.header}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/3064/3064197.png",
          }}
          style={styles.logo}
        />
        <Text style={styles.appTitle}>SecureVault</Text>
        <Text style={styles.subtitle}>Privacy first. Simple. Offline.</Text>
      </View>

      {/* Buttons */}
      <View style={styles.btnBox}>
        <Pressable style={styles.primaryBtn} onPress={() => router.push(`/(auth)/set-pin`)}>
          <Text style={styles.primaryText}>Set PIN</Text>
        </Pressable>

        <Pressable style={styles.secondaryBtn} onPress={() => router.push(`/(vault)/enter-pin`)}>
          <Text style={styles.secondaryText}>Enter PIN</Text>
        </Pressable>
      </View>

      {/* Footer */}
      <Text style={styles.footer}>🔒 Protect your privacy with SecureVault</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  header: {
    alignItems: "center",
    marginBottom: 50,
  },
  logo: {
    width: 100,
    height: 100,
    tintColor: "#FFD93D",
    marginBottom: 10,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: "900",
    color: "#fff",
  },
  subtitle: {
    fontSize: 14,
    color: "#aaa",
    marginTop: 4,
  },
  btnBox: {
    width: "100%",
    alignItems: "center",
  },
  primaryBtn: {
    backgroundColor: "#FFD93D",
    paddingVertical: 16,
    borderRadius: 14,
    width: "85%",
    marginBottom: 16,
    elevation: 3,
  },
  primaryText: {
    color: "#111",
    textAlign: "center",
    fontWeight: "800",
    fontSize: 16,
  },
  secondaryBtn: {
    borderWidth: 1.5,
    borderColor: "#FFD93D",
    paddingVertical: 16,
    borderRadius: 14,
    width: "85%",
  },
  secondaryText: {
    color: "#FFD93D",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },
  footer: {
    position: "absolute",
    bottom: 40,
    color: "#777",
    fontSize: 13,
  },
});
