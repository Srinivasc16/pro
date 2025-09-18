import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const HORIZONTAL_PADDING = 20;
const CARD_MARGIN = 16;
const CARD_WIDTH = SCREEN_WIDTH - HORIZONTAL_PADDING * 2;

const ecoGames = [
  {
    id: "1",
    title: "Adopt a Seed",
    subtitle: "Nurture your seed into a thriving tree 🌱",
    color: "#E8F5E9",
    borderColor: "#A5D6A7",
    iconName: "leaf",
    iconColor: "#2E7D32",
    route: "/games/adopt-a-seed",
    difficulty: "Easy",
    coins: 50,
  },
  {
    id: "2",
    title: "Beach Cleaner",
    subtitle: "Collect trash & save marine life 🏖️",
    color: "#E0F7FA",
    borderColor: "#80DEEA",
    iconName: "trash",
    iconColor: "#006064",
    route: "/games/beach-cleaner",
    difficulty: "Medium",
    coins: 75,
  },
];

export default function EcoGamesScreen() {
  const router = useRouter();

  const handleGamePress = (game) => {
    router.push(game.route);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "#4CAF50";
      case "Medium":
        return "#FF9800";
      case "Hard":
        return "#F44336";
      default:
        return "#757575";
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Real Life Eco Challenges</Text>
        <Text style={styles.subtitle}>
          Play games that make a difference in real life!
        </Text>
      </View>

      {/* Cards */}
      {ecoGames.map((game) => (
        <TouchableOpacity
          key={game.id}
          activeOpacity={0.8}
          style={[styles.card, { backgroundColor: game.color, borderColor: game.borderColor }]}
          onPress={() => handleGamePress(game)}
        >
          {/* Difficulty Badge */}
          <View
            style={[
              styles.difficultyBadge,
              { backgroundColor: getDifficultyColor(game.difficulty) },
            ]}
          >
            <Text style={styles.difficultyText}>{game.difficulty}</Text>
          </View>

          {/* Icon */}
          <View style={styles.iconContainer}>
            <Ionicons name={game.iconName} size={40} color={game.iconColor} />
          </View>

          {/* Text Content */}
          <Text style={[styles.cardTitle, { color: game.iconColor }]}>
            {game.title}
          </Text>
          <Text style={styles.cardSubtitle}>{game.subtitle}</Text>

          {/* Bottom Row */}
          <View style={styles.bottomRow}>
            <View>
            </View>
            <TouchableOpacity
              style={[styles.playButton, { backgroundColor: game.iconColor }]}
              onPress={() => handleGamePress(game)}
            >
              <Ionicons name="play" size={18} color="#FFF" />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FDF6E3",
  },
  header: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: 30,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#5D4E37",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    color: "#8B7355",
    opacity: 0.9,
  },
  card: {
    borderRadius: 28,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    width: CARD_WIDTH,
    alignSelf: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.12,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  difficultyBadge: {
    position: "absolute",
    top: 16,
    left: 16,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    zIndex: 1,
  },
  difficultyText: {
    color: "#FFF",
    fontSize: 11,
    fontWeight: "700",
  },
  iconContainer: {
    alignSelf: "flex-end",
    backgroundColor: "#FFF",
    borderRadius: 50,
    padding: 12,
    marginBottom: 12,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 6,
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#5D4E37",
    opacity: 0.85,
    marginBottom: 16,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  coinsContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
  },
  coinsText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#2D5A2D",
    marginLeft: 4,
  },
  playButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },
});
