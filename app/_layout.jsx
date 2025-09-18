import { Stack, usePathname, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import Chatbot from "./Chatbot"; // ✅ fix import

export default function Layout() {
  const pathname = usePathname();
  const router = useRouter();

  const getPlaceName = () => {
    switch (pathname) {
      case "/":
        return "Home";
      case "/games":
        return "Fun Eco-Games";
      case "/lessons":
        return "Learn & Discover";
      case "/badges":
        return "Your Achievements";
      case "/leaderboard":
        return "Leaderboard";
      default:
        const segments = pathname.split("/").filter(Boolean);
        return segments[segments.length - 1]
          .replace(/-/g, " ")
          .replace(/\b\w/g, (l) => l.toUpperCase());
    }
  };

  const isHomePage = pathname === "/";
  const showBackButton = !isHomePage;

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <>
      <StatusBar style="dark" backgroundColor="#FDF6E3" />

      {/* Custom Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          {/* Left side */}
          <View style={styles.leftSection}>
            {showBackButton ? (
              <TouchableOpacity
                onPress={handleBackPress}
                style={styles.backButton}
              >
                <Ionicons name="chevron-back" size={24} color="#5D4E37" />
              </TouchableOpacity>
            ) : (
              <View style={styles.logoContainer}>
                <View style={styles.logoIcon}>
                  <Ionicons name="earth" size={28} color="#8B4513" />
                </View>
                <Text style={styles.appTitle}>Earthly</Text>
              </View>
            )}
          </View>

          {/* Center */}
          {!isHomePage && (
            <View style={styles.centerSection}>
              <Text style={styles.placeName}>{getPlaceName()}</Text>
            </View>
          )}

          {/* Right side - Score */}
          <View style={styles.scoreContainer}>
            <View style={styles.scoreIcon}>
              <Ionicons name="leaf" size={18} color="#228B22" />
            </View>
            <Text style={styles.scoreText}>1,240</Text>
          </View>
        </View>
      </View>

      {/* Navigation */}
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="games" />
        <Stack.Screen name="lessons" />
        <Stack.Screen name="badges" />
        <Stack.Screen name="leaderboard" />
      </Stack>

      {/* Chatbot (hidden on games page) */}
      {pathname !== "/ecohunt" && <Chatbot />}
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#FDF6E3",
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 2,
    borderBottomColor: "#F5F0E8",
    elevation: 4,
    shadowColor: "#5D4E37",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  centerSection: {
    flex: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#F5F0E8",
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#5D4E37",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F5F0E8",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    elevation: 2,
    shadowColor: "#8B4513",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  appTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#5D4E37",
    fontFamily: "System",
    letterSpacing: -0.5,
  },
  placeName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#5D4E37",
    fontFamily: "System",
    letterSpacing: -0.3,
    textAlign: "center",
  },
  scoreContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0F8E8",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: "#D4E8D4",
    elevation: 3,
    shadowColor: "#228B22",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    minWidth: 80,
  },
  scoreIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#E8F5E8",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  scoreText: {
    fontWeight: "800",
    color: "#2D5A2D",
    fontSize: 16,
    fontFamily: "System",
    letterSpacing: 0.5,
  },
});
