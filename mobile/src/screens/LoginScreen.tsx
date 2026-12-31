import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../App";
import { useAuth } from "../store/auth";
import { colors } from "../lib/theme";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login, demoLogin, loading } = useAuth();

  async function submit() {
    setError("");
    try {
      await login(email, password);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function demo() {
    setError("");
    try {
      await demoLogin();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.subtitle}>Sign in to continue.</Text>

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
        placeholder="you@example.com"
      />
      <Text style={styles.label}>Password</Text>
      <TextInput
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Pressable style={styles.btnPrimary} onPress={submit} disabled={loading}>
        <Text style={styles.btnPrimaryText}>{loading ? "Signing in…" : "Sign in"}</Text>
      </Pressable>

      <View style={styles.divider}>
        <View style={styles.line} />
        <Text style={styles.dividerText}>OR</Text>
        <View style={styles.line} />
      </View>

      <Pressable style={styles.btnOutline} onPress={demo}>
        <Text style={styles.btnOutlineText}>Continue as Demo User</Text>
      </Pressable>

      <Pressable style={{ marginTop: 24 }} onPress={() => navigation.navigate("Signup")}>
        <Text style={{ textAlign: "center", color: colors.brand, fontWeight: "600" }}>
          New here? Create an account
        </Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: colors.bg },
  title: { fontSize: 26, fontWeight: "700", color: colors.text, marginTop: 12 },
  subtitle: { fontSize: 14, color: colors.muted, marginBottom: 24 },
  label: { fontSize: 12, color: colors.muted, marginTop: 12, marginBottom: 6, fontWeight: "600" },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 15,
  },
  error: { color: colors.danger, marginTop: 12, fontSize: 14 },
  btnPrimary: {
    marginTop: 20,
    backgroundColor: colors.brand,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  btnPrimaryText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  divider: { flexDirection: "row", alignItems: "center", marginVertical: 20 },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
  dividerText: { marginHorizontal: 8, color: colors.muted, fontSize: 12 },
  btnOutline: {
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  btnOutlineText: { color: colors.text, fontWeight: "600", fontSize: 15 },
});
