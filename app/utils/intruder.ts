import AsyncStorage from "@react-native-async-storage/async-storage";

const LOG_KEY = "intruder_logs";

export type IntruderLog = {
  id: string;
  time: number;
  selfieUri?: string;
  screenshotUri?: string;
};

export async function saveIntruderShot({
  selfieUri,
  screenshotUri,
}: {
  selfieUri?: string | null;
  screenshotUri?: string | null;
}) {
  const logs = await getIntruderLogs();
  const newLog: IntruderLog = {
    id: Date.now().toString(),
    time: Date.now(),
    selfieUri: selfieUri ?? undefined,
    screenshotUri: screenshotUri ?? undefined,
  };

  logs.push(newLog);
  await AsyncStorage.setItem(LOG_KEY, JSON.stringify(logs));
}

export async function getIntruderLogs() {
  const logs = await AsyncStorage.getItem(LOG_KEY);
  return logs ? JSON.parse(logs) : [];
}

export async function clearIntruderLogs() {
  await AsyncStorage.removeItem(LOG_KEY);
}
