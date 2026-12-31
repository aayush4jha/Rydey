import { useCallback, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import type { RewardsEntry } from "@rydey/shared";
import { api } from "../lib/api";
import { colors } from "../lib/theme";
import { relativeTime } from "../lib/format";

export default function RewardsScreen() {
  const [points, setPoints] = useState(0);
  const [history, setHistory] = useState<RewardsEntry[]>([]);
  const [offers, setOffers] = useState<Array<{ id: string; title: string; cost: number }>>([]);

  const load = useCallback(async () => {
    try {
      const b = await api.rewardsBalance();
      setPoints(b.points);
      setHistory(b.history);
      const o = await api.offers();
      setOffers(o);
    } catch {}
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  async function redeem(id: string) {
    try {
      const r = await api.redeem(id);
      Alert.alert("Redeemed!", `Voucher: ${r.voucherCode}`);
      load();
    } catch (e) {
      Alert.alert("Oops", (e as Error).message);
    }
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16 }}>
      <View style={styles.hero}>
        <Text style={{ color: "#d1fae5" }}>Rydey Points</Text>
        <Text style={styles.heroPoints}>{points.toLocaleString("en-IN")}</Text>
        <Text style={{ color: "#ecfdf5", marginTop: 2 }}>Earn 1 point per ₹10 spent.</Text>
      </View>

      <Text style={styles.sectionTitle}>Redeem offers</Text>
      {offers.map((o) => (
        <View key={o.id} style={styles.offer}>
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: "700" }}>{o.title}</Text>
            <Text style={{ color: colors.muted, fontSize: 12 }}>{o.cost} points</Text>
          </View>
          <Pressable
            style={[styles.btn, points < o.cost && { opacity: 0.4 }]}
            disabled={points < o.cost}
            onPress={() => redeem(o.id)}
          >
            <Text style={styles.btnText}>Redeem</Text>
          </Pressable>
        </View>
      ))}

      <Text style={styles.sectionTitle}>Activity</Text>
      {history.length === 0 && (
        <Text style={{ color: colors.muted, fontSize: 13 }}>No activity yet.</Text>
      )}
      {history.map((h) => (
        <View key={h.id} style={styles.history}>
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: "600" }}>{h.reason}</Text>
            <Text style={{ color: colors.muted, fontSize: 11 }}>
              {relativeTime(h.createdAt)}
            </Text>
          </View>
          <Text
            style={{
              fontWeight: "800",
              color: h.pointsDelta >= 0 ? colors.brand : colors.text,
            }}
          >
            {h.pointsDelta > 0 ? "+" : ""}
            {h.pointsDelta}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.brand,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  heroPoints: { color: "#fff", fontSize: 44, fontWeight: "800", marginTop: 4 },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    marginTop: 6,
    marginBottom: 8,
    color: colors.text,
  },
  offer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  btn: {
    backgroundColor: colors.brand,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  btnText: { color: "#fff", fontWeight: "700" },
  history: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 6,
    flexDirection: "row",
    alignItems: "center",
  },
});
