import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import Leaderboard from "./Leaderboard";
const { width, height } = Dimensions.get("window");
export default function KidFriendlyEcoHome() {
  const navigation = useNavigation();

  const handleCardPress = (cardName, route) => {
    navigation.navigate(route);
  };

  const categoryCards = [
    {
      id: 1,
      name: "Real Life Tasks",
      subtitle: "Make a Difference Today",
      icon: "checkmark-circle",
      route: "Tasks",
      gradientStart: "#799F0C",
      gradientEnd: "#ACBB78",
      iconBg: "#ACBB78",
      text: "WORLD",
      shadowColor: "#4facfe",
      patterns: ["✅", "🌿", "🎯"],
    },
    {
      id: 2,
      name: "Fun Eco-Games",
      subtitle: "Play & Learn Together",
      icon: "game-controller",
      route: "Games",
      gradientStart: "#0F2027",
      gradientEnd: "#2C5364",
      iconBg: "#2C5364",
      text: "FUN",
      shadowColor: "#FF6B6B",
      patterns: ["🎮", "🌱", "🌟"],
    },
    {
      id: 3,
      name: "Interactive Lessons",
      subtitle: "Discover Amazing Facts",
      icon: "library",
      route: "Videos",
      gradientStart: "#667eea",
      gradientEnd: "#764ba2",
      iconBg: "#7B68EE",
      text: "LEARN",
      shadowColor: "#667eea",
      patterns: ["📚", "💡", "🔬"],
    },
    {
      id: 4,
      name: "NGO Partnerships",
      subtitle: "Real Impact Projects",
      icon: "people",
      route: "ExploreNGO",
      gradientStart: "#314755",
      gradientEnd: "#26a0da",
      iconBg: "#26a0da",
      shadowColor: "#f093fb",
      text: "IMPACT",
      patterns: ["🤝", "💚", "🌍"],
    },
  ];

  const CategoryCard = ({ card }) => (
    <TouchableOpacity
      style={[
        styles.categoryCard,
        {
          shadowColor: card.shadowColor,
        },
      ]}
      onPress={() => handleCardPress(card.name, card.route)}
      activeOpacity={0.85}
    >
      {/* Gradient Background */}
      <View
        style={[
          styles.gradientBackground,
          {
            backgroundColor: card.gradientStart,
          },
        ]}
      >
        {/* Overlay Gradient Effect */}
        <View
          style={[
            styles.gradientOverlay,
            {
              backgroundColor: card.gradientEnd,
            },
          ]}
        />

        {/* Card Content */}
        <View style={styles.categoryContent}>
          {/* Top Section - Icon */}
          <View style={styles.categoryTop}>
            <View
              style={[
                styles.categoryIconContainer,
                { backgroundColor: card.iconBg },
              ]}
            >
              <Ionicons name={card.icon} size={36} color="#FFFFFF" />
            </View>

            {/* Fun Indicator */}
            <View style={styles.funIndicator}>
              <Text style={styles.funText}>{card.text}</Text>
            </View>
          </View>

          {/* Bottom Section - Text */}
          <View style={styles.categoryBottom}>
            <View style={styles.categoryTextContainer}>
              <Text style={styles.categoryTitle}>{card.name}</Text>
              <Text style={styles.categorySubtitle}>{card.subtitle}</Text>
            </View>

            <TouchableOpacity
              style={styles.playButton}
              onPress={() => handleCardPress(card.name, card.route)}
            >
              <Ionicons name="arrow-forward" size={24} color="#000000" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Decorative Elements */}
        <View style={styles.decorativeCircle1} />
        <View style={styles.decorativeCircle2} />
        <View style={styles.shimmerEffect} />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Main Content */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Category Cards */}
        <View style={styles.categorySection}>
          {categoryCards.map((card, index) => (
            <View
              key={card.id}
              style={{
                marginBottom: index === categoryCards.length - 1 ? 40 : 28,
              }}
            >
              <CategoryCard card={card} />
            </View>
          ))}
        </View>

        {/* Impact Message */}
        <Leaderboard></Leaderboard>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDF6E3",
  },
  backgroundPattern: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: "hidden",
  },
  cloudShape1: {
    position: "absolute",
    top: 80,
    right: -40,
    width: 120,
    height: 60,
    backgroundColor: "rgba(255, 255, 255, 0.4)",
    borderRadius: 30,
    opacity: 0.7,
  },
  cloudShape2: {
    position: "absolute",
    top: 160,
    left: -30,
    width: 100,
    height: 50,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 25,
    opacity: 0.7,
  },
  sunShape: {
    position: "absolute",
    top: 100,
    right: 40,
    width: 50,
    height: 50,
    backgroundColor: "#FFD700",
    borderRadius: 25,
    opacity: 0.8,
    ...Platform.select({
      ios: {
        shadowColor: "#FFD700",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 20,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 20,
    paddingBottom: 40,
  },
  welcomeSection: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    alignItems: "center",
  },
  welcomeTitle: {
    fontSize: 26,
    fontWeight: "900",
    color: "#2D5A2D",
    textAlign: "center",
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: "#5D4E37",
    textAlign: "center",
    opacity: 0.9,
    lineHeight: 22,
    marginBottom: 24,
  },
  quickStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  statBubble: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignItems: "center",
    flex: 1,
    marginHorizontal: 6,
    borderWidth: 2,
    borderColor: "#E8F5E8",
    ...Platform.select({
      ios: {
        shadowColor: "#2E7D32",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "800",
    color: "#2E7D32",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#5D4E37",
    fontWeight: "600",
    textAlign: "center",
  },
  categorySection: {
    paddingHorizontal: 16,
    paddingTop: 0,
  },
  categoryCard: {
    height: 220,
    borderRadius: 32,
    overflow: "hidden",
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.3,
        shadowRadius: 24,
      },
      android: {
        elevation: 20,
      },
    }),
  },
  gradientBackground: {
    flex: 1,
    borderRadius: 32,
    position: "relative",
  },
  gradientOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 32,
    opacity: 0.7,
  },
  floatingPattern: {
    position: "absolute",
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  pattern1: {
    top: 20,
    right: 30,
  },
  pattern2: {
    top: 80,
    left: 20,
  },
  pattern3: {
    bottom: 80,
    right: 50,
  },
  patternText: {
    fontSize: 20,
  },
  categoryContent: {
    flex: 1,
    padding: 28,
    justifyContent: "space-between",
    zIndex: 10,
  },
  categoryTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  categoryIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "rgba(255, 255, 255, 0.3)",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  funIndicator: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  funText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#FF6B6B",
    letterSpacing: 0.8,
  },
  categoryBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  categoryTextContainer: {
    flex: 1,
    marginRight: 20,
  },
  categoryTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: "#FFFFFF",
    marginBottom: 8,
    letterSpacing: -0.5,
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  categorySubtitle: {
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.95)",
    fontWeight: "600",
    lineHeight: 22,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  playButton: {
    width: 64,
    height: 64,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  decorativeCircle1: {
    position: "absolute",
    top: -30,
    right: -30,
    width: 120,
    height: 120,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 60,
  },
  decorativeCircle2: {
    position: "absolute",
    bottom: -40,
    left: -40,
    width: 140,
    height: 140,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 70,
  },
  shimmerEffect: {
    position: "absolute",
    top: 0,
    left: -100,
    width: 50,
    height: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    transform: [{ skewX: "-20deg" }],
  },
  impactCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 24,
    marginTop: 20,
    borderRadius: 28,
    padding: 28,
    borderWidth: 3,
    borderColor: "#E8F5E8",
    ...Platform.select({
      ios: {
        shadowColor: "#2E7D32",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 16,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  impactHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  impactTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#2E7D32",
    letterSpacing: -0.3,
  },
  impactText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#5D4E37",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 24,
  },
  impactIcons: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
  },
  impactIcon: {
    width: 50,
    height: 50,
    backgroundColor: "#F0F8E8",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#E8F5E8",
  },
  impactEmoji: {
    fontSize: 24,
  },
});
