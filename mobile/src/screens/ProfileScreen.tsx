import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../store/auth";
import { colors } from "../lib/theme";

export default function ProfileScreen() {
  const user = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);

  if (!user) return null;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16 }}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={{ fontSize: 22, fontWeight: "800", color: colors.brand }}>
            {user.name.charAt(0).toUpperCase()}
          </Text>
        </View>
        <View>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>
          {user.phone ? <Text style={styles.email}>{user.phone}</Text> : null}
        </View>
      </View>

      <View style={styles.grid}>
        <Stat label="Rewards" value={`${user.rewardsPoints} pts`} />
        <Stat label="Saved places" value={String(user.savedLocations.length)} />
        <Stat label="Contacts" value={String(user.emergencyContacts.length)} />
        <Stat
          label="Joined"
          value={new Date(user.createdAt).toLocaleDateString()}
        />
      </View>

      <Pressable style={styles.btn} onPress={logout}>
        <Text style={styles.btnText}>Sign out</Text>
      </Pressable>

      <Text style={styles.footer}>
        Demo profile. Hooked into backend endpoints for payments, KYC, and emergency
        contacts — ready to extend.
      </Text>
    </ScrollView>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={{ color: colors.muted, fontSize: 11 }}>{label}</Text>
      <Text style={{ fontWeight: "800", fontSize: 16, marginTop: 2 }}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 999,
    backgroundColor: colors.brandLight,
    alignItems: "center",
    justifyContent: "center",
  },
  name: { fontSize: 18, fontWeight: "800" },
  email: { color: colors.muted, fontSize: 13 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 12,
  },
  stat: {
    flexBasis: "48%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  btn: {
    marginTop: 16,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: "#fff",
  },
  btnText: { fontWeight: "700", color: colors.text },
  footer: {
    marginTop: 18,
    textAlign: "center",
    color: colors.muted,
    fontSize: 12,
  },
});
