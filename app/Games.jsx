import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const HORIZONTAL_PADDING = 20;
const CARD_MARGIN = 12;
const NUM_COLUMNS = 2;
const CARD_WIDTH =
  (SCREEN_WIDTH - HORIZONTAL_PADDING * 2 - CARD_MARGIN * (NUM_COLUMNS - 1)) /
  NUM_COLUMNS;

const games = [
  {
    id: "1",
    title: "Hungry Shark",
    subtitle: "Swim, hunt & clean the ocean",
    color: "#E0F7FA",
    borderColor: "#80DEEA",
    iconName: "shark-fin",
    iconColor: "#006064",
    route: "/games/hungry-shark",
    difficulty: "Easy",
    coins: 50,
  },
  {
    id: "2",
    title: "Forest Fire Escape",
    subtitle: "Save wildlife from wildfires",
    color: "#FFF3E0",
    borderColor: "#FFCC80",
    iconName: "fire",
    iconColor: "#E65100",
    route: "/games/forest-fire-escape",
    difficulty: "Medium",
    coins: 75,
  },
  {
    id: "3",
    title: "Chain of Life",
    subtitle: "Build the food chain to survive",
    color: "#F1F8E9",
    borderColor: "#AED581",
    iconName: "link-variant",
    iconColor: "#33691E",
    route: "/games/chain-of-life",
    difficulty: "Hard",
    coins: 100,
  },
  {
    id: "4",
    title: "Shield the Ozone",
    subtitle: "Block harmful rays & protect Earth",
    color: "#E3F2FD",
    borderColor: "#90CAF9",
    iconName: "shield",
    iconColor: "#1565C0",
    route: "/games/shield-the-ozone",
    difficulty: "Easy",
    coins: 50,
  },
  {
    id: "5",
    title: "Renewable Rush",
    subtitle: "Race to build clean energy plants",
    color: "#FFF8E1",
    borderColor: "#FFE082",
    iconName: "solar-power",
    iconColor: "#FF8F00",
    route: "/games/renewable-rush",
    difficulty: "Medium",
    coins: 75,
  },
  {
    id: "6",
    title: "Clean and Catch",
    subtitle: "Catch trash & keep rivers clean",
    color: "#F3E5F5",
    borderColor: "#CE93D8",
    iconName: "delete-variant",
    iconColor: "#6A1B9A",
    route: "Trashcatch",
    difficulty: "Easy",
    coins: 50,
  },
  {
    id: "7",
    title: "Toxic Trouble",
    subtitle: "Neutralize toxins before time runs out",
    color: "#FFEBEE",
    borderColor: "#EF9A9A",
    iconName: "biohazard",
    iconColor: "#C62828",
    route: "/games/toxic-trouble",
    difficulty: "Hard",
    coins: 100,
  },
  {
    id: "8",
    title: "Eco Emoji Hunt",
    subtitle: "Match emojis with eco-actions",
    color: "#E8F5E9",
    borderColor: "#A5D6A7",
    iconName: "emoticon-happy-outline",
    iconColor: "#2E7D32",
    route: "ecohunt",
    difficulty: "Easy",
    coins: 50,
  },
  {
    id: "9",
    title: "Endangered Species",
    subtitle: "Spot & save endangered animals",
    color: "#FFFDE7",
    borderColor: "#FFF59D",
    iconName: "panda",
    iconColor: "#827717",
    route: "endanger",
    difficulty: "Medium",
    coins: 75,
  },
  {
    id: "10",
    title: "Word Scramble",
    subtitle: "Unscramble eco-related words",
    color: "#EDE7F6",
    borderColor: "#B39DDB",
    iconName: "alphabetical-variant",
    iconColor: "#4527A0",
    route: "/games/word-scramble",
    difficulty: "Easy",
    coins: 50,
  },
  {
    id: "11",
    title: "Hangman",
    subtitle: "Guess eco words, save the stickman",
    color: "#E0F2F1",
    borderColor: "#80CBC4",
    iconName: "human-handsup",
    iconColor: "#004D40",
    route: "/games/hangman",
    difficulty: "Medium",
    coins: 75,
  },
  {
    id: "12",
    title: "Quiz",
    subtitle: "Test your environmental knowledge",
    color: "#F9FBE7",
    borderColor: "#DCE775",
    iconName: "help-circle-outline",
    iconColor: "#827717",
    route: "/games/quiz",
    difficulty: "Medium",
    coins: 75,
  },
  {
    id: "13",
    title: "EcoCrossword",
    subtitle: "Solve eco crosswords & learn",
    color: "#FAFAFA",
    borderColor: "#E0E0E0",
    iconName: "format-letter-matches",
    iconColor: "#424242",
    route: "crossword",
    difficulty: "Hard",
    coins: 100,
  },
];

export default function GamesScreen() {
  const router = useRouter();

  const handleGamePress = (game) => {
    // Navigate to the specific game screen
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

  const renderItem = ({ item, index }) => {
    const isRightColumn = (index + 1) % NUM_COLUMNS === 0;

    return (
      <TouchableOpacity
        activeOpacity={0.75}
        style={[
          styles.card,
          {
            backgroundColor: item.color,
            borderColor: item.borderColor,
            width: CARD_WIDTH,
            marginRight: isRightColumn ? 0 : CARD_MARGIN,
          },
        ]}
        onPress={() => handleGamePress(item)}
      >
        {/* Difficulty Badge */}
        <View
          style={[
            styles.difficultyBadge,
            { backgroundColor: getDifficultyColor(item.difficulty) },
          ]}
        >
          <Text style={styles.difficultyText}>{item.difficulty}</Text>
        </View>

        {/* Header with Icon */}
        <View style={styles.cardHeader}>
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: item.borderColor },
            ]}
          >
            <Ionicons name={item.iconName} size={28} color={item.iconColor} />
          </View>
        </View>

        {/* Content */}
        <View style={styles.textContent}>
          <Text
            numberOfLines={1}
            style={[styles.title, { color: item.iconColor }]}
          >
            {item.title}
          </Text>
          <Text numberOfLines={2} style={styles.subtitle}>
            {item.subtitle}
          </Text>
        </View>

        {/* Bottom Row - Coins and Play Button */}
        <View style={styles.bottomRow}>
          <View style={styles.coinsContainer}></View>

          <TouchableOpacity
            style={[styles.playButton, { backgroundColor: item.iconColor }]}
            onPress={() => handleGamePress(item)}
          >
            <Ionicons name="play" size={14} color="#FFF" />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Welcome Section */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeTitle}>Ready to Play?</Text>
        <Text style={styles.welcomeSubtitle}>
          Choose a game and start your eco-adventure!
        </Text>

        {/* Stats Row */}
      </View>

      {/* Games Grid */}
      <FlatList
        contentContainerStyle={styles.list}
        data={games}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={NUM_COLUMNS}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FDF6E3", // Cream background
  },
  welcomeSection: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: 20,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#5D4E37",
    marginBottom: 6,
    letterSpacing: -0.5,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: "#8B7355",
    opacity: 0.9,
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statCard: {
    backgroundColor: "#F5F0E8",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    alignItems: "center",
    flex: 1,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: "#E8DCC0",
    ...Platform.select({
      ios: {
        shadowColor: "#5D4E37",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "800",
    color: "#5D4E37",
    marginTop: 4,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: "#8B7355",
    fontWeight: "600",
  },
  list: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingBottom: 40,
  },
  card: {
    borderRadius: 24,
    padding: 16,
    marginBottom: 0,
    borderWidth: 2,
    height: 190,
    justifyContent: "space-between",
    position: "relative",
    overflow: "hidden",
    // Enhanced shadow
    ...Platform.select({
      ios: {
        shadowColor: "#5D4E37",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 16,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  difficultyBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 1,
  },
  difficultyText: {
    color: "#FFF",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  cardHeader: {
    alignItems: "flex-end",
    marginBottom: 8,
    marginTop: 20,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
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
  textContent: {
    flex: 1,
    justifyContent: "center",
    paddingVertical: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 3,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 12,
    color: "#8B7355",
    lineHeight: 16,
    opacity: 0.9,
    fontWeight: "500",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  coinsContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  coinsText: {
    color: "#2D5A2D",
    fontSize: 12,
    fontWeight: "700",
    marginLeft: 4,
  },
  playButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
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
});
