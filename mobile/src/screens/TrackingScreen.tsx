import { useEffect, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { Ride } from "@rydey/shared";
import type { RootStackParamList } from "../../App";
import { api } from "../lib/api";
import { colors } from "../lib/theme";
import { providerLabel, rupee } from "../lib/format";

type Nav = NativeStackNavigationProp<RootStackParamList, "Tracking">;
type Rt = RouteProp<RootStackParamList, "Tracking">;

export default function TrackingScreen() {
  const nav = useNavigation<Nav>();
  const r = useRoute<Rt>();
  const rideId = r.params.rideId;
  const [ride, setRide] = useState<Ride | null>(null);
  const [driverKm, setDriverKm] = useState(0);

  useEffect(() => {
    let active = true;
    const tick = async () => {
      try {
        const r = await api.track(rideId);
        if (!active) return;
        setRide(r.ride);
        setDriverKm(r.driverDistanceKm);
      } catch {}
    };
    tick();
    const id = setInterval(tick, 3000);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, [rideId]);

  async function onCancel() {
    Alert.alert("Cancel ride?", "A fee may apply.", [
      { text: "No", style: "cancel" },
      {
        text: "Yes, cancel",
        style: "destructive",
        onPress: async () => {
          try {
            const r = await api.cancel(rideId);
            setRide(r);
          } catch (e) {
            Alert.alert("Error", (e as Error).message);
          }
        },
      },
    ]);
  }

  async function onSos() {
    try {
      const r = await api.sos(rideId);
      Alert.alert(
        "🚨 SOS dispatched",
        `${r.notifiedContacts.length} emergency contact(s) notified. Call ${r.emergencyNumber} now.`,
      );
    } catch (e) {
      Alert.alert("Error", (e as Error).message);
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
      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapLabel}>Live map</Text>
        <Text style={{ color: colors.muted, fontSize: 12 }}>
          {ride.pickup.label} → {ride.drop.label}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.statusLabel}>Status</Text>
        <Text style={styles.statusValue}>{ride.status}</Text>
        {ride.status === "booked" && (
          <Text style={styles.statusSub}>Driver is {driverKm.toFixed(1)} km away.</Text>
        )}
        {ride.status === "ongoing" && (
          <Text style={styles.statusSub}>On the way to {ride.drop.label}.</Text>
        )}
        {ride.status === "completed" && (
          <Text style={styles.statusSub}>Arrived. {ride.pointsEarned} pts earned.</Text>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          {providerLabel(ride.provider)} · {ride.vehicleType}
        </Text>
        <Text style={styles.cardSub}>
          {ride.driver?.name} · ★ {ride.driver?.rating}
        </Text>
        <Text style={styles.cardSub}>
          {ride.driver?.vehicleModel} · {ride.driver?.vehicleNumber}
        </Text>
        <Text style={{ marginTop: 6, fontSize: 13 }}>
          Fare: {rupee(ride.fareEstimate)}
        </Text>
      </View>

      {ride.status !== "completed" && ride.status !== "cancelled" && (
        <>
          <Pressable style={[styles.btn, { backgroundColor: colors.danger }]} onPress={onSos}>
            <Text style={styles.btnText}>🚨 SOS</Text>
          </Pressable>
          <Pressable style={[styles.btn, styles.btnOutline]} onPress={onCancel}>
            <Text style={[styles.btnText, { color: colors.text }]}>Cancel ride</Text>
          </Pressable>
        </>
      )}

      {ride.status === "completed" && (
        <Pressable
          style={[styles.btn, { backgroundColor: colors.brand }]}
          onPress={() => nav.replace("RideDetail", { rideId })}
        >
          <Text style={styles.btnText}>Rate your ride</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  mapPlaceholder: {
    height: 220,
    backgroundColor: colors.brandLight,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  mapLabel: { fontWeight: "700", fontSize: 20, color: colors.brand },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 12,
  },
  cardTitle: { fontWeight: "700", fontSize: 14 },
  cardSub: { color: colors.muted, fontSize: 13, marginTop: 2 },
  statusLabel: { fontSize: 11, color: colors.muted, textTransform: "uppercase", fontWeight: "700" },
  statusValue: { fontSize: 22, fontWeight: "800", textTransform: "capitalize", marginTop: 2 },
  statusSub: { color: colors.muted, marginTop: 4, fontSize: 13 },
  btn: { paddingVertical: 14, borderRadius: 12, alignItems: "center", marginTop: 8 },
  btnOutline: { borderWidth: 1, borderColor: colors.border, backgroundColor: "#fff" },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
