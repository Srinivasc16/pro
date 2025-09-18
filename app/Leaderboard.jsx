import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const institutionData = [
  { id: "1", name: "MLR Institute of Technology", points: 4800 },
  { id: "2", name: "Temple University", points: 4500 },
  { id: "3", name: "Central College", points: 4200 },
  { id: "4", name: "State North Institution", points: 3900 },
  { id: "5", name: "Keynes & Bentley", points: 3700 },
  { id: "6", name: "Zed University", points: 3500 },
  { id: "7", name: "Marchwood Institute", points: 3300 },
  { id: "8", name: "Chris College", points: 3100 },
];

const individualData = [
  { id: "1", name: "Srinivas", points: 780 },
  { id: "2", name: "Sai Sree", points: 750 },
  { id: "3", name: "Sreeja", points: 720 },
  { id: "4", name: "Akshita", points: 690 },
  { id: "5", name: "Datta", points: 650 },
  { id: "6", name: "Varun", points: 630 },
  { id: "7", name: "Rohit", points: 600 },
  { id: "8", name: "Ananya", points: 580 },
  { id: "9", name: "Pranav", points: 560 },
  { id: "10", name: "Kavya", points: 540 },
];

const Leaderboard = () => {
  const [activeTab, setActiveTab] = useState("Institution");

  const data = activeTab === "Institution" ? institutionData : individualData;

  return (
    <View style={styles.container}>
      {/* Header */}

      {/* Leaderboard Title */}
      <Text style={styles.leaderboardTitle}>Leaderboard</Text>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "Institution" && styles.activeTab]}
          onPress={() => setActiveTab("Institution")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "Institution" && styles.activeTabText,
            ]}
          >
            Institution
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === "Individual" && styles.activeTab]}
          onPress={() => setActiveTab("Individual")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "Individual" && styles.activeTabText,
            ]}
          >
            Individual
          </Text>
        </TouchableOpacity>
      </View>

      {/* Leaderboard List */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            {item.id === "1" ? (
              <Ionicons
                name="trophy"
                size={20}
                color="#FFD700"
                style={styles.rankIcon}
              />
            ) : item.id === "2" ? (
              <Ionicons
                name="trophy"
                size={20}
                color="#C0C0C0"
                style={styles.rankIcon}
              />
            ) : item.id === "3" ? (
              <Ionicons
                name="trophy"
                size={20}
                color="#CD7F32"
                style={styles.rankIcon}
              />
            ) : (
              <Text style={styles.rank}>{item.id}</Text>
            )}

            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.points}>
              {item.points} <Ionicons name="leaf" size={16} color="#2C5938" />
            </Text>
          </View>
        )}
      />

      {/* Bottom Navigation */}
    </View>
  );
};

export default Leaderboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDF6E3",
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    marginBottom: 12,
    borderRadius: 12,
  },
  logo: {
    width: 40,
    height: 40,
    marginRight: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2C5938",
  },
  leaderboardTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1C3C26",
    marginBottom: 16,
  },
  tabs: {
    flexDirection: "row",
    marginBottom: 16,
    backgroundColor: "#FDF6E3",
    borderRadius: 50,
    padding: 4,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
    borderRadius: 50,
  },
  activeTab: {
    backgroundColor: "#A8E6A1",
  },
  tabText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  activeTabText: {
    color: "#1C3C26",
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FDF6E3",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#000000",
  },
  rank: {
    fontSize: 16,
    fontWeight: "700",
    marginRight: 12,
    color: "#2C3C2C",
    width: 24,
  },
  rankIcon: {
    marginRight: 12,
  },
  name: {
    fontSize: 16,
    color: "#333",
    flex: 1,
  },
  points: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2C5938",
    flexDirection: "row",
    alignItems: "center",
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  navItem: {
    alignItems: "center",
  },
  navText: {
    fontSize: 12,
    marginTop: 2,
    color: "#333",
  },
});
