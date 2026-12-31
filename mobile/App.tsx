import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";

import LandingScreen from "./src/screens/LandingScreen";
import LoginScreen from "./src/screens/LoginScreen";
import SignupScreen from "./src/screens/SignupScreen";
import HomeScreen from "./src/screens/HomeScreen";
import CompareScreen from "./src/screens/CompareScreen";
import TrackingScreen from "./src/screens/TrackingScreen";
import HistoryScreen from "./src/screens/HistoryScreen";
import RideDetailScreen from "./src/screens/RideDetailScreen";
import RewardsScreen from "./src/screens/RewardsScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import { useAuth } from "./src/store/auth";
import { colors } from "./src/lib/theme";

export type RootStackParamList = {
  Landing: undefined;
  Login: undefined;
  Signup: undefined;
  Tabs: undefined;
  Compare: undefined;
  Tracking: { rideId: string };
  RideDetail: { rideId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator();

function TabsNav() {
  return (
    <Tabs.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.brand,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 12, fontWeight: "600" },
        headerStyle: { backgroundColor: "#ffffff" },
        headerTitleStyle: { color: colors.brand, fontWeight: "700" },
      }}
    >
      <Tabs.Screen name="Book" component={HomeScreen} />
      <Tabs.Screen name="Rides" component={HistoryScreen} />
      <Tabs.Screen name="Rewards" component={RewardsScreen} />
      <Tabs.Screen name="Profile" component={ProfileScreen} />
    </Tabs.Navigator>
  );
}

export default function App() {
  const { user, loading, init } = useAuth();

  useEffect(() => {
    init();
  }, [init]);

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator color={colors.brand} size="large" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: "#ffffff" },
            headerTitleStyle: { color: colors.brand, fontWeight: "700" },
            headerShadowVisible: false,
          }}
        >
          {!user ? (
            <>
              <Stack.Screen
                name="Landing"
                component={LandingScreen}
                options={{ headerShown: false }}
              />
              <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Sign in" }} />
              <Stack.Screen name="Signup" component={SignupScreen} options={{ title: "Create account" }} />
            </>
          ) : (
            <>
              <Stack.Screen
                name="Tabs"
                component={TabsNav}
                options={{ headerShown: false }}
              />
              <Stack.Screen name="Compare" component={CompareScreen} options={{ title: "Compare rides" }} />
              <Stack.Screen name="Tracking" component={TrackingScreen} options={{ title: "Live ride" }} />
              <Stack.Screen
                name="RideDetail"
                component={RideDetailScreen}
                options={{ title: "Ride details" }}
              />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
