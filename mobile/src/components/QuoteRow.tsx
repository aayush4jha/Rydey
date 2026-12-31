import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Quote } from "@rydey/shared";
import { providerBg, providerFg, providerLabel, rupee } from "../lib/format";
import { colors } from "../lib/theme";

interface Props {
  quote: Quote;
  selected?: boolean;
  onPress?: () => void;
}

export default function QuoteRow({ quote, selected, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.card, selected && styles.selected]}
    >
      <View style={styles.left}>
        <View
          style={[
            styles.providerBadge,
            { backgroundColor: providerBg(quote.provider) },
          ]}
        >
          <Text style={[styles.providerText, { color: providerFg(quote.provider) }]}>
            {providerLabel(quote.provider).slice(0, 4).toUpperCase()}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.name} numberOfLines={1}>{quote.displayName}</Text>
          <Text style={styles.meta}>
            {quote.etaMinutes} min · {quote.durationMinutes} min trip · {quote.distanceKm} km
          </Text>
          <View style={styles.tags}>
            {quote.tags.includes("cheapest") && (
              <Tag bg="#d1fae5" fg="#047857" label="Cheapest" />
            )}
            {quote.tags.includes("fastest") && (
              <Tag bg="#dbeafe" fg="#1d4ed8" label="Fastest" />
            )}
            {quote.tags.includes("greenest") && (
              <Tag bg="#dcfce7" fg="#15803d" label="Greenest" />
            )}
            {quote.surgeMultiplier >= 1.25 && (
              <Tag bg="#fee2e2" fg="#b91c1c" label={`${quote.surgeMultiplier}× surge`} />
            )}
          </View>
        </View>
      </View>
      <View style={{ alignItems: "flex-end" }}>
        <Text style={styles.fare}>{rupee(quote.fare)}</Text>
        <Text style={styles.co2}>{quote.co2Kg} kg CO₂</Text>
      </View>
    </Pressable>
  );
}

function Tag({ bg, fg, label }: { bg: string; fg: string; label: string }) {
  return (
    <View style={{ backgroundColor: bg, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2, marginRight: 4, marginTop: 4 }}>
      <Text style={{ color: fg, fontSize: 10, fontWeight: "700" }}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  selected: { borderColor: colors.brand, borderWidth: 2 },
  left: { flexDirection: "row", alignItems: "center", flex: 1, gap: 10 },
  providerBadge: {
    width: 48,
    height: 48,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  providerText: { fontWeight: "800", fontSize: 11 },
  name: { fontWeight: "700", fontSize: 14 },
  meta: { color: colors.muted, fontSize: 12, marginTop: 2 },
  tags: { flexDirection: "row", flexWrap: "wrap" },
  fare: { fontWeight: "800", fontSize: 18 },
  co2: { fontSize: 10, color: colors.muted, marginTop: 2 },
});
