import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const videos = [
  {
    id: "1",
    title: "Climate Change Explained",
    subtitle: "Understanding global warming and its impact on our planet",
    duration: "12:34",
    views: "2.4M",
    thumbnail: "/home/srinivasc/Desktop/pro/my-app/assets/4.jpg",
    category: "Environment",
    difficulty: "Beginner",
    coins: 25,
    route: "/videos/climate-change",
  },
  {
    id: "2",
    title: "Renewable Energy Solutions",
    subtitle: "Solar, wind, and hydro power transforming our future",
    duration: "18:42",
    views: "1.8M",
    thumbnail: "https://via.placeholder.com/150x100/FF9800/FFFFFF?text=Energy",
    category: "Technology",
    difficulty: "Intermediate",
    coins: 35,
    route: "/videos/renewable-energy",
  },
  {
    id: "3",
    title: "Ocean Conservation",
    subtitle: "Protecting marine life and reducing plastic pollution",
    duration: "15:20",
    views: "3.1M",
    thumbnail: "https://via.placeholder.com/150x100/2196F3/FFFFFF?text=Ocean",
    category: "Conservation",
    difficulty: "Beginner",
    coins: 30,
    route: "/videos/ocean-conservation",
  },
  {
    id: "4",
    title: "Sustainable Agriculture",
    subtitle: "Modern farming techniques for a greener tomorrow",
    duration: "22:15",
    views: "956K",
    thumbnail: "https://via.placeholder.com/150x100/8BC34A/FFFFFF?text=Farm",
    category: "Agriculture",
    difficulty: "Advanced",
    coins: 45,
    route: "/videos/sustainable-agriculture",
  },
  {
    id: "5",
    title: "Wildlife Protection",
    subtitle: "Endangered species and conservation efforts worldwide",
    duration: "14:58",
    views: "2.7M",
    thumbnail:
      "https://via.placeholder.com/150x100/FF5722/FFFFFF?text=Wildlife",
    category: "Wildlife",
    difficulty: "Beginner",
    coins: 25,
    route: "/videos/wildlife-protection",
  },
  {
    id: "6",
    title: "Green Cities Initiative",
    subtitle: "Urban planning for sustainable living and clean air",
    duration: "19:33",
    views: "1.3M",
    thumbnail: "https://via.placeholder.com/150x100/607D8B/FFFFFF?text=Cities",
    category: "Urban Planning",
    difficulty: "Intermediate",
    coins: 40,
    route: "/videos/green-cities",
  },
];

export default function VideosScreen() {
  const router = useRouter();

  const handleVideoPress = (video) => {
    router.push(video.route);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Beginner":
        return "#4CAF50";
      case "Intermediate":
        return "#FF9800";
      case "Advanced":
        return "#F44336";
      default:
        return "#757575";
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      Environment: "#2E7D32",
      Technology: "#1565C0",
      Conservation: "#00838F",
      Agriculture: "#558B2F",
      Wildlife: "#E65100",
      "Urban Planning": "#424242",
    };
    return colors[category] || "#757575";
  };

  const formatViews = (views) => {
    if (views.includes("M")) return views + " views";
    if (views.includes("K")) return views + " views";
    return views + " views";
  };

  const renderVideoItem = ({ item, index }) => {
    const isEven = index % 2 === 0;

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.videoCard,
          { flexDirection: isEven ? "row" : "row-reverse" },
        ]}
        onPress={() => handleVideoPress(item)}
      >
        {/* Video Thumbnail Container */}
        <View style={styles.thumbnailContainer}>
          <View style={styles.thumbnail}>
            {/* Placeholder for video thumbnail */}
            <View
              style={[
                styles.thumbnailPlaceholder,
                { backgroundColor: getCategoryColor(item.category) },
              ]}
            >
              <Ionicons
                name="play-circle"
                size={40}
                color="rgba(255,255,255,0.9)"
              />
            </View>
          </View>

          {/* Duration Badge */}
          <View style={styles.durationBadge}>
            <Text style={styles.durationText}>{item.duration}</Text>
          </View>

          {/* Difficulty Badge */}
          <View
            style={[
              styles.difficultyBadge,
              { backgroundColor: getDifficultyColor(item.difficulty) },
            ]}
          >
            <Text style={styles.difficultyText}>{item.difficulty}</Text>
          </View>
        </View>

        {/* Video Content */}
        <View
          style={[
            styles.contentContainer,
            { alignItems: isEven ? "flex-start" : "flex-end" },
          ]}
        >
          <View
            style={[
              styles.content,
              { alignItems: isEven ? "flex-start" : "flex-end" },
            ]}
          >
            {/* Category Tag */}
            <View
              style={[
                styles.categoryTag,
                { backgroundColor: getCategoryColor(item.category) },
              ]}
            >
              <Text style={styles.categoryText}>{item.category}</Text>
            </View>

            {/* Title and Subtitle */}
            <Text
              style={[
                styles.videoTitle,
                { textAlign: isEven ? "left" : "right" },
              ]}
              numberOfLines={2}
            >
              {item.title}
            </Text>
            <Text
              style={[
                styles.videoSubtitle,
                { textAlign: isEven ? "left" : "right" },
              ]}
              numberOfLines={2}
            >
              {item.subtitle}
            </Text>

            {/* Stats Row */}
            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Ionicons name="eye-outline" size={14} color="#8B7355" />
                <Text style={styles.statText}>{formatViews(item.views)}</Text>
              </View>

              <View style={styles.coinsContainer}>
                <Ionicons name="leaf" size={14} color="#228B22" />
                <Text style={styles.coinsText}>{item.coins}</Text>
              </View>
            </View>

            {/* Watch Button */}
            <TouchableOpacity
              style={[
                styles.watchButton,
                { backgroundColor: getCategoryColor(item.category) },
              ]}
              onPress={() => handleVideoPress(item)}
            >
              <Ionicons name="play" size={16} color="#FFF" />
              <Text style={styles.watchButtonText}>Watch Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header Section */}
      <View style={styles.headerSection}>
        <Text style={styles.headerTitle}>Education Videos</Text>
        <Text style={styles.headerSubtitle}>
          Learn about sustainability through engaging video content
        </Text>
      </View>

      {/* Videos List */}
      <FlatList
        data={videos}
        keyExtractor={(item) => item.id}
        renderItem={renderVideoItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.videosList}
        ItemSeparatorComponent={() => <View style={{ height: 20 }} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FDF6E3",
  },
  headerSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#5D4E37",
    marginBottom: 6,
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#8B7355",
    opacity: 0.9,
    marginBottom: 20,
    lineHeight: 22,
  },
  quickStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  statCard: {
    backgroundColor: "#F5F0E8",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    alignItems: "center",
    flex: 1,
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
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: "#8B7355",
    fontWeight: "600",
  },
  videosList: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  videoCard: {
    backgroundColor: "#F8F5F2",
    borderRadius: 20,
    padding: 16,
    borderWidth: 2,
    borderColor: "#F0E8D8",
    alignItems: "center",
    gap: 16,
    ...Platform.select({
      ios: {
        shadowColor: "#5D4E37",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.12,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  thumbnailContainer: {
    position: "relative",
  },
  thumbnail: {
    width: 140,
    height: 200,
    borderRadius: 16,
    overflow: "hidden",
  },
  thumbnailPlaceholder: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    opacity: 0.8,
  },
  durationBadge: {
    position: "absolute",
    bottom: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.8)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  durationText: {
    color: "#FFF",
    fontSize: 10,
    fontWeight: "700",
  },
  difficultyBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    color: "#FFF",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  contentContainer: {
    flex: 1,
    justifyContent: "center",
  },
  content: {
    flex: 1,
    maxWidth: "100%",
  },
  categoryTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  categoryText: {
    color: "#FFF",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  videoTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#5D4E37",
    marginBottom: 6,
    letterSpacing: -0.3,
    lineHeight: 24,
  },
  videoSubtitle: {
    fontSize: 13,
    color: "#8B7355",
    opacity: 0.9,
    marginBottom: 12,
    lineHeight: 18,
    fontWeight: "500",
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 12,
  },
  stat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statText: {
    fontSize: 11,
    color: "#8B7355",
    fontWeight: "600",
  },
  coinsContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0F8E8",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D4E8D4",
    gap: 4,
  },
  coinsText: {
    color: "#2D5A2D",
    fontSize: 11,
    fontWeight: "700",
  },
  watchButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
    gap: 6,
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
  watchButtonText: {
    color: "#FFF",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
});
