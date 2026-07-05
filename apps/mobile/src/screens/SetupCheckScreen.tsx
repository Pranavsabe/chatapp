import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { checkBackendHealth } from "@/services/api";
import { colors } from "@/theme/colors";

type Status = "loading" | "ok" | "error";

export function SetupCheckScreen() {
  const [status, setStatus] = useState<Status>("loading");
  const [dbStatus, setDbStatus] = useState<string>("");

  useEffect(() => {
    checkBackendHealth()
      .then((res) => {
        setStatus("ok");
        setDbStatus(res.db);
      })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ChatApp</Text>
      <Text style={styles.subtitle}>Module 1 — pipeline check</Text>

      {status === "loading" && <ActivityIndicator color={colors.primary} />}
      {status === "ok" && (
        <Text style={styles.success}>
          ✅ Backend reachable{"\n"}✅ Database: {dbStatus}
        </Text>
      )}
      {status === "error" && (
        <Text style={styles.error}>
          ❌ Could not reach backend.{"\n"}
          Check EXPO_PUBLIC_API_URL in .env and that the backend is running.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 12,
  },
  title: { fontSize: 32, fontWeight: "700", color: colors.text },
  subtitle: { fontSize: 14, color: colors.textMuted, marginBottom: 24 },
  success: { color: colors.success, textAlign: "center", fontSize: 16 },
  error: { color: colors.error, textAlign: "center", fontSize: 14 },
});
