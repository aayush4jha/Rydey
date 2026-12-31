import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import type { Location } from "@rydey/shared";
import { searchPlaces } from "../lib/places";
import { colors } from "../lib/theme";

interface Props {
  label: string;
  value: Location | null;
  onChange: (loc: Location | null) => void;
  placeholder?: string;
}

export default function PlacePicker({ label, value, onChange, placeholder }: Props) {
  const [query, setQuery] = useState(value?.label ?? "");
  const [open, setOpen] = useState(false);

  const results = searchPlaces(query);

  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={query}
        onFocus={() => setOpen(true)}
        onChangeText={(t) => {
          setQuery(t);
          setOpen(true);
          if (!t) onChange(null);
        }}
      />
      {open && results.length > 0 && (
        <View style={styles.dropdown}>
          {results.map((p) => (
            <Pressable
              key={`${p.label}-${p.lat}`}
              onPress={() => {
                onChange(p);
                setQuery(p.label);
                setOpen(false);
              }}
              style={styles.row}
            >
              <Text style={{ fontSize: 14, fontWeight: "600" }}>{p.label}</Text>
              <Text style={{ fontSize: 12, color: colors.muted }} numberOfLines={1}>
                {p.address}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 12, color: colors.muted, marginBottom: 6, fontWeight: "600" },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 15,
  },
  dropdown: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    marginTop: 4,
  },
  row: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
});
