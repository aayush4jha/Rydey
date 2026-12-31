import { useMemo, useState } from "react";
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../App";
import QuoteRow from "../components/QuoteRow";
import { route } from "./HomeScreen";
import { api } from "../lib/api";
import { colors } from "../lib/theme";
import { rupee } from "../lib/format";

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Sort = "price" | "eta" | "eco";

export default function CompareScreen() {
  const navigation = useNavigation<Nav>();
  const [sort, setSort] = useState<Sort>("price");
  const [selectedId, setSelectedId] = useState<string | null>(
    route.quotes?.quotes[0]?.id ?? null,
  );
  const [payment, setPayment] = useState<"upi" | "card" | "wallet" | "cash">("upi");
  const [booking, setBooking] = useState(false);

  const data = useMemo(() => {
    const list = [...(route.quotes?.quotes ?? [])];
    if (sort === "price") list.sort((a, b) => a.fare - b.fare);
    if (sort === "eta") list.sort((a, b) => a.etaMinutes - b.etaMinutes);
    if (sort === "eco") list.sort((a, b) => a.co2Kg - b.co2Kg);
    return list;
  }, [sort]);

  async function onBook() {
    if (!selectedId || !route.pickup || !route.drop) return;
    setBooking(true);
    try {
      const ride = await api.book({
        quoteId: selectedId,
        paymentMethod: payment,
        pickup: route.pickup,
        drop: route.drop,
      });
      navigation.replace("Tracking", { rideId: ride.id });
    } catch (e) {
      Alert.alert("Booking failed", (e as Error).message);
    } finally {
      setBooking(false);
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={styles.routeCard}>
        <Text style={styles.routeFrom}>From: {route.pickup?.label}</Text>
        <Text style={styles.routeTo}>To: {route.drop?.label}</Text>
        {route.quotes?.historicalAverage ? (
          <Text style={styles.histAvg}>
            Historical avg on this route: {rupee(route.quotes.historicalAverage)}
          </Text>
        ) : null}
      </View>

      <View style={styles.sortRow}>
        <Text style={{ color: colors.muted, fontSize: 12 }}>Sort:</Text>
        {(["price", "eta", "eco"] as const).map((k) => (
          <Pressable
            key={k}
            onPress={() => setSort(k)}
            style={[styles.sortChip, sort === k && styles.sortChipActive]}
          >
            <Text
              style={[
                styles.sortChipText,
                sort === k && { color: "#fff" },
              ]}
            >
              {k === "price" ? "Cheapest" : k === "eta" ? "Fastest" : "Greenest"}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={data}
        keyExtractor={(q) => q.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 200 }}
        renderItem={({ item }) => (
          <QuoteRow
            quote={item}
            selected={item.id === selectedId}
            onPress={() => setSelectedId(item.id)}
          />
        )}
      />

      <View style={styles.bookBar}>
        <View style={{ flexDirection: "row", marginBottom: 8, flexWrap: "wrap" }}>
          {(["upi", "card", "wallet", "cash"] as const).map((m) => (
            <Pressable
              key={m}
              onPress={() => setPayment(m)}
              style={[styles.payChip, payment === m && styles.payChipActive]}
            >
              <Text
                style={{
                  color: payment === m ? colors.brand : colors.muted,
                  fontSize: 11,
                  fontWeight: "700",
                }}
              >
                {m.toUpperCase()}
              </Text>
            </Pressable>
          ))}
        </View>
        <Pressable
          style={[styles.btnBook, (!selectedId || booking) && { opacity: 0.5 }]}
          onPress={onBook}
          disabled={!selectedId || booking}
        >
          <Text style={styles.btnBookText}>
            {booking ? "Booking…" : "Book selected ride"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  routeCard: {
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    padding: 12,
  },
  routeFrom: { fontSize: 13, color: colors.muted },
  routeTo: { fontSize: 15, fontWeight: "700", marginTop: 2 },
  histAvg: { marginTop: 6, fontSize: 12, color: colors.brand, fontWeight: "600" },
  sortRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  sortChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.border,
  },
  sortChipActive: { backgroundColor: colors.brand, borderColor: colors.brand },
  sortChipText: { fontSize: 12, fontWeight: "700", color: colors.text },
  bookBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: "#fff",
  },
  payChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 6,
    marginBottom: 4,
  },
  payChipActive: { backgroundColor: colors.brandLight, borderColor: colors.brand },
  btnBook: {
    backgroundColor: colors.accent,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  btnBookText: { color: "#fff", fontWeight: "800", fontSize: 16 },
});
