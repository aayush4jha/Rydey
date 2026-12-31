import { useCallback, useState } from "react";
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { Ride } from "@rydey/shared";
import type { RootStackParamList } from "../../App";
import { api } from "../lib/api";
import { colors } from "../lib/theme";
import { providerLabel, relativeTime, rupee } from "../lib/format";

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function HistoryScreen() {
  const nav = useNavigation<Nav>();
  const [rides, setRides] = useState<Ride[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    setRefreshing(true);
    try {
      setRides(await api.rideHistory());
    } finally {
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  return (
    <FlatList
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: 16 }}
      data={rides}
      keyExtractor={(r) => r.id}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} />}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={{ color: colors.muted }}>No rides yet.</Text>
        </View>
      }
      renderItem={({ item }) => (
        <Pressable
          style={styles.row}
          onPress={() => nav.navigate("RideDetail", { rideId: item.id })}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.meta}>
              {relativeTime(item.startedAt)} · {providerLabel(item.provider)}
            </Text>
            <Text style={styles.title}>
              {item.pickup.label} → {item.drop.label}
            </Text>
            <Text
              style={[
                styles.status,
                item.status === "completed"
                  ? { color: colors.success }
                  : item.status === "cancelled"
                    ? { color: colors.danger }
                    : { color: colors.warn },
              ]}
            >
              {item.status}
            </Text>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={styles.fare}>{rupee(item.fareFinal ?? item.fareEstimate)}</Text>
            {item.pointsEarned > 0 && (
              <Text style={{ fontSize: 11, color: colors.brand }}>
                +{item.pointsEarned} pts
              </Text>
            )}
          </View>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  empty: { padding: 40, alignItems: "center" },
  row: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  meta: { fontSize: 11, color: colors.muted },
  title: { fontWeight: "700", fontSize: 15, marginTop: 2 },
  status: { marginTop: 4, fontSize: 11, fontWeight: "700", textTransform: "uppercase" },
  fare: { fontWeight: "800", fontSize: 16 },
});
