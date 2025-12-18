import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShadowVisible: false }}>
        
        {/* --- Main entry (Welcome) screen --- */}
        <Stack.Screen name="index" options={{ title: "Welcome" }} />

        {/* --- Authentication screens --- */}
        <Stack.Screen name="(auth)/set-pin" options={{ title: "Set PIN" }} />
        <Stack.Screen name="(auth)/confirm-pin" options={{ title: "Confirm PIN" }} />
        <Stack.Screen name="(auth)/forgot-pin" options={{ title: "Forgot PIN" }} />  {/* ⭐ Added */}

        {/* --- Vault area --- */}
        <Stack.Screen name="(vault)/dashboard" options={{ title: "SecureVault" }} />
        <Stack.Screen name="(vault)/enter-pin" options={{ title: "Enter PIN" }} />
        <Stack.Screen name="(vault)/settings" options={{ title: "Settings" }} />
      </Stack>
    </GestureHandlerRootView>
  );
}
