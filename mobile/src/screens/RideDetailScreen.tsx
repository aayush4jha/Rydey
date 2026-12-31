import { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRoute, RouteProp } from "@react-navigation/native";
import type { Ride } from "@rydey/shared";
import type { RootStackParamList } from "../../App";
import { api } from "../lib/api";
import { colors } from "../lib/theme";
import { providerLabel, relativeTime, rupee } from "../lib/format";

type Rt = RouteProp<RootStackParamList, "RideDetail">;

export default function RideDetailScreen() {
  const r = useRoute<Rt>();
  const rideId = r.params.rideId;
  const [ride, setRide] = useState<Ride | null>(null);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.ride(rideId).then(setRide).catch(() => {});
  }, [rideId]);

  async function submit() {
    if (!rating) return;
    setSaving(true);
    try {
      const r = await api.rate(rideId, rating, feedback || undefined);
      setRide(r);
    } finally {
      setSaving(false);
    }
  }

  if (!ride) {
    return (
      <View style={styles.center}>
        <Text style={{ color: colors.muted }}>Loading…</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16 }}>
      <View style={styles.card}>
        <Text style={styles.meta}>
          {relativeTime(ride.startedAt)} · {providerLabel(ride.provider)}
        </Text>
        <Text style={styles.title}>
          {ride.pickup.label} → {ride.drop.label}
        </Text>
        <Text style={styles.sub}>{ride.pickup.address}</Text>
        <Text style={styles.sub}>{ride.drop.address}</Text>
      </View>

      <View style={styles.grid}>
        <Stat label="Fare" value={rupee(ride.fareFinal ?? ride.fareEstimate)} />
        <Stat label="Status" value={ride.status} />
        <Stat label="CO₂" value={`${ride.co2Kg} kg`} />
        <Stat label="Rewards" value={`+${ride.pointsEarned}`} />
      </View>

      {ride.driver && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Driver</Text>
          <Text>{ride.driver.name} · ★ {ride.driver.rating}</Text>
          <Text style={styles.sub}>
            {ride.driver.vehicleModel} · {ride.driver.vehicleNumber}
          </Text>
        </View>
      )}

      {ride.status === "completed" && !ride.rating && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Rate your trip</Text>
          <View style={{ flexDirection: "row", gap: 4, marginTop: 8 }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Pressable
                key={n}
                onPress={() => setRating(n)}
                style={[
                  styles.star,
                  n <= rating && { backgroundColor: "#fbbf24" },
                ]}
              >
                <Text style={{ fontSize: 18, color: n <= rating ? "#fff" : colors.muted }}>★</Text>
              </Pressable>
            ))}
          </View>
          <TextInput
            style={styles.input}
            multiline
            numberOfLines={3}
            placeholder="Optional feedback"
            value={feedback}
            onChangeText={setFeedback}
          />
          <Pressable
            style={[styles.btn, (!rating || saving) && { opacity: 0.5 }]}
            disabled={!rating || saving}
            onPress={submit}
          >
            <Text style={styles.btnText}>{saving ? "Submitting…" : "Submit rating"}</Text>
          </Pressable>
        </View>
      )}

      {ride.rating && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Your rating</Text>
          <Text style={{ color: "#f59e0b", fontSize: 20 }}>
            {"★".repeat(ride.rating)}
          </Text>
          {ride.feedback ? <Text style={styles.sub}>{ride.feedback}</Text> : null}
        </View>
      )}
    </ScrollView>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={{ fontSize: 11, color: colors.muted }}>{label}</Text>
      <Text style={{ fontWeight: "800", fontSize: 16, marginTop: 2, textTransform: "capitalize" }}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,
  },
  meta: { fontSize: 11, color: colors.muted },
  title: { fontWeight: "700", fontSize: 16, marginTop: 2 },
  sub: { color: colors.muted, fontSize: 13, marginTop: 2 },
  cardTitle: { fontWeight: "700", fontSize: 14, marginBottom: 4 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 10,
  },
  stat: {
    flexBasis: "48%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  star: {
    width: 38,
    height: 38,
    borderRadius: 999,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 10,
    marginTop: 10,
    minHeight: 70,
    textAlignVertical: "top",
  },
  btn: {
    marginTop: 12,
    backgroundColor: colors.brand,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "700" },
});
