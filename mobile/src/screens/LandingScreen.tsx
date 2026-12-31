import { Text, View, StyleSheet, Pressable, SafeAreaView } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../App";
import { colors } from "../lib/theme";

type Props = NativeStackScreenProps<RootStackParamList, "Landing">;

export default function LandingScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoWrap}>
        <Text style={styles.logo}>Rydey</Text>
        <Text style={styles.tagline}>
          One search. Three providers.{"\n"}The cheapest ride in two taps.
        </Text>
      </View>
      <View style={styles.actions}>
        <Pressable
          style={[styles.btn, styles.btnPrimary]}
          onPress={() => navigation.navigate("Signup")}
        >
          <Text style={styles.btnPrimaryText}>Create account</Text>
        </Pressable>
        <Pressable
          style={[styles.btn, styles.btnOutline]}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.btnOutlineText}>Sign in</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.brand,
    padding: 24,
    justifyContent: "space-between",
  },
  logoWrap: { marginTop: 80 },
  logo: { color: "#fff", fontSize: 56, fontWeight: "800", letterSpacing: -1 },
  tagline: { color: "#ecfdf5", fontSize: 18, marginTop: 16, lineHeight: 26 },
  actions: { gap: 12, marginBottom: 20 },
  btn: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  btnPrimary: { backgroundColor: "#fff" },
  btnPrimaryText: { color: colors.brand, fontWeight: "700", fontSize: 16 },
  btnOutline: { borderWidth: 1, borderColor: "rgba(255,255,255,0.6)" },
  btnOutlineText: { color: "#fff", fontWeight: "600", fontSize: 16 },
});
