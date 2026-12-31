import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import type { Location, QuoteResponse } from "@rydey/shared";
import type { RootStackParamList } from "../../App";
import PlacePicker from "../components/PlacePicker";
import { PLACES } from "../lib/places";
import { api } from "../lib/api";
import { rupee } from "../lib/format";
import { colors } from "../lib/theme";

type Nav = NativeStackNavigationProp<RootStackParamList>;

// Shared ephemeral state between Home and Compare screens
export const route = { pickup: null as Location | null, drop: null as Location | null, quotes: null as QuoteResponse | null };

export default function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const [pickup, setPickup] = useState<Location | null>(PLACES[0]);
  const [drop, setDrop] = useState<Location | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [prediction, setPrediction] = useState<null | {
    currentEstimate: number;
    predictedEstimate: number;
    recommendation: string;
  }>(null);

  async function onCompare() {
    if (!pickup || !drop) {
      setError("Pick both pickup and drop.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await api.quotes(pickup, drop);
      route.pickup = pickup;
      route.drop = drop;
      route.quotes = res;
      navigation.navigate("Compare");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  async function onPredict() {
    if (!pickup || !drop) return;
    const p = await api.predict(pickup, drop, 60);
    setPrediction(p);
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.heading}>Where to?</Text>
      <Text style={styles.sub}>Compare Ola, Uber, and Rapido instantly.</Text>

      <View style={styles.card}>
        <PlacePicker label="Pickup" value={pickup} onChange={setPickup} />
        <PlacePicker label="Drop" value={drop} onChange={setDrop} />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Pressable style={styles.btnPrimary} onPress={onCompare} disabled={loading}>
          <Text style={styles.btnPrimaryText}>
            {loading ? "Searching…" : "Compare rides"}
          </Text>
        </Pressable>
        <Pressable style={styles.btnOutline} onPress={onPredict}>
          <Text style={styles.btnOutlineText}>Predict fare (+1 hr)</Text>
        </Pressable>
      </View>

      {prediction && (
        <View style={styles.card}>
          <Text style={styles.predTitle}>Fare prediction</Text>
          <View style={{ flexDirection: "row", alignItems: "center", marginTop: 8 }}>
            <View>
              <Text style={styles.predLabel}>Now</Text>
              <Text style={styles.predVal}>{rupee(prediction.currentEstimate)}</Text>
            </View>
            <Text style={{ color: colors.muted, marginHorizontal: 12 }}>→</Text>
            <View>
              <Text style={styles.predLabel}>In 60 min</Text>
              <Text style={styles.predVal}>{rupee(prediction.predictedEstimate)}</Text>
            </View>
          </View>
          <Text style={styles.predMsg}>{prediction.recommendation}</Text>
        </View>
      )}

      <Text style={styles.subheading}>Quick picks</Text>
      <View style={styles.grid}>
        {PLACES.slice(0, 6).map((p) => (
          <Pressable
            key={p.label}
            style={styles.quick}
            onPress={() => setDrop(p)}
          >
            <Text style={styles.quickLabel}>{p.label}</Text>
            <Text style={styles.quickAddr} numberOfLines={1}>{p.address}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  heading: { fontSize: 24, fontWeight: "800", color: colors.text },
  sub: { fontSize: 13, color: colors.muted, marginTop: 2, marginBottom: 16 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 16,
  },
  error: { color: colors.danger, fontSize: 13, marginBottom: 8 },
  btnPrimary: {
    backgroundColor: colors.brand,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  btnPrimaryText: { color: "#fff", fontWeight: "700" },
  btnOutline: {
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  btnOutlineText: { color: colors.text, fontWeight: "600" },
  predTitle: { fontWeight: "700" },
  predLabel: { fontSize: 11, color: colors.muted },
  predVal: { fontSize: 18, fontWeight: "800" },
  predMsg: { color: colors.brand, fontWeight: "600", marginTop: 8 },
  subheading: { fontSize: 12, fontWeight: "700", color: colors.muted, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 8 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  quick: {
    width: "48%",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 10,
  },
  quickLabel: { fontWeight: "700", fontSize: 13 },
  quickAddr: { fontSize: 11, color: colors.muted },
});
