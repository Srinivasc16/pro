import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
  SafeAreaView,
} from "react-native";

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Levels definition
const levels = [
  {
    level: 1,
    rows: 9,
    cols: 9,
    words: [
      { number: 1, direction: "across", row: 0, col: 0, answer: "WATER", clue: "Essential for life; covers ~71% of Earth (5 letters)." },
      { number: 2, direction: "down", row: 0, col: 4, answer: "RECYCLE", clue: "Process of converting waste into reusable material (7 letters)." },
    ],
  },
  {
    level: 2,
    rows: 10,
    cols: 12,
    words: [
      { number: 1, direction: "across", row: 0, col: 0, answer: "GREEN", clue: "Color associated with environment (5 letters)." },
      { number: 2, direction: "down", row: 0, col: 4, answer: "NATURE", clue: "The natural world (6 letters)." },
      { number: 3, direction: "across", row: 5, col: 4, answer: "ENERGY", clue: "Power from resources (6 letters)." },
    ],
  },
  {
    level: 3,
    rows: 11,
    cols: 13,
    words: [
      { number: 1, direction: "across", row: 0, col: 0, answer: "CLIMATE", clue: "Long-term patterns of weather in an area (7 letters)." },
      { number: 2, direction: "down", row: 0, col: 6, answer: "EARTH", clue: "Our home planet (5 letters)." },
      { number: 3, direction: "across", row: 4, col: 6, answer: "HABITAT", clue: "The natural home of a plant or animal (7 letters)." },
      { number: 4, direction: "down", row: 4, col: 12, answer: "TREES", clue: "Large plants that produce oxygen (5 letters)." },
    ],
  },
  {
    level: 4,
    rows: 13,
    cols: 17,
    words: [
      { number: 1, direction: "across", row: 0, col: 0, answer: "DEFORESTATION", clue: "Large-scale removal of forests (13 letters)." },
      { number: 2, direction: "down", row: 0, col: 12, answer: "NATURE", clue: "The natural world (6 letters)." },
      { number: 3, direction: "across", row: 5, col: 12, answer: "EARTH", clue: "The world we live on (5 letters)." },
      { number: 4, direction: "down", row: 5, col: 16, answer: "HUMANS", clue: "Species that often impact the environment (6 letters)." },
    ],
  },
  {
    level: 5,
    rows: 16,
    cols: 24,
    words: [
      { number: 1, direction: "across", row: 0, col: 0, answer: "SUSTAINABLE", clue: "Meeting present needs without harming future generations (11 letters)." },
      { number: 2, direction: "down", row: 0, col: 10, answer: "ECOSYSTEM", clue: "A biological community and its environment (9 letters)." },
      { number: 3, direction: "across", row: 8, col: 10, answer: "MITIGATION", clue: "Actions to reduce the severity of climate change (10 letters)." },
      { number: 4, direction: "down", row: 8, col: 19, answer: "NATURAL", clue: "Existing in or caused by nature (7 letters)." },
      { number: 5, direction: "across", row: 14, col: 19, answer: "LIFE", clue: "Characteristic that distinguishes living things (4 letters)." },
    ],
  },
];

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#0a1f1a',
  },
  container: {
    flex: 1,
    backgroundColor: '#0a1f1a',
  },
  mainContent: {
    flex: 1,
  },
  scrollContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  headerContainer: {
    marginVertical: 16,
    paddingVertical: 20,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(46, 139, 87, 0.3)',
    shadowColor: '#4ade80',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#4ade80',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    shadowColor: '#4ade80',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  iconText: {
    fontSize: 24,
  },
  titleContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#4ade80',
    marginBottom: 4,
    textShadowColor: 'rgba(74, 222, 128, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  levelText: {
    fontSize: 14,
    color: '#a3a3a3',
    fontWeight: '600',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  completionBadge: {
    backgroundColor: '#22c55e',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    shadowColor: '#22c55e',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  completionBadgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '900',
  },
  cluesButton: {
    width: 48,
    height: 48,
    backgroundColor: '#3b82f6',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  cluesButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4ade80',
    borderRadius: 3,
    shadowColor: '#4ade80',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 6,
    elevation: 4,
  },
  gridSection: {
    marginBottom: 20,
  },
  gridScrollContainer: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  gridWrapper: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(74, 222, 128, 0.2)',
    shadowColor: '#4ade80',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
  },
  gridRow: {
    flexDirection: 'row',
  },
  emptyCell: {
    width: 32,
    height: 32,
    margin: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 6,
  },
  activeCell: {
    width: 32,
    height: 32,
    margin: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderWidth: 1.5,
    borderColor: 'rgba(74, 222, 128, 0.4)',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    shadowColor: '#4ade80',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  activeCellFocused: {
    backgroundColor: 'rgba(74, 222, 128, 0.25)',
    borderColor: '#4ade80',
    shadowOpacity: 0.4,
    shadowRadius: 8,
    transform: [{ scale: 1.1 }],
  },
  cellNumber: {
    position: 'absolute',
    top: -6,
    left: -6,
    backgroundColor: '#4ade80',
    color: '#0a1f1a',
    fontSize: 10,
    fontWeight: '900',
    width: 16,
    height: 16,
    borderRadius: 8,
    textAlign: 'center',
    textAlignVertical: 'center',
    zIndex: 10,
    shadowColor: '#4ade80',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 6,
  },
  cellInput: {
    width: '100%',
    height: '100%',
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '800',
    color: '#ffffff',
    backgroundColor: 'transparent',
    padding: 0,
  },
  controlsContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 12,
    paddingHorizontal: 4,
  },
  primaryButton: {
    backgroundColor: '#4ade80',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4ade80',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  secondaryButton: {
    backgroundColor: '#f97316',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#f97316',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  buttonText: {
    color: '#0a1f1a',
    textAlign: 'center',
    fontWeight: '800',
    fontSize: 14,
    marginLeft: 8,
  },
  buttonIcon: {
    fontSize: 16,
  },
  messageContainer: {
    marginBottom: 16,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 2,
  },
  messageSuccess: {
    backgroundColor: 'rgba(34, 197, 94, 0.15)',
    borderColor: 'rgba(34, 197, 94, 0.4)',
    shadowColor: '#22c55e',
  },
  messageError: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderColor: 'rgba(239, 68, 68, 0.4)',
    shadowColor: '#ef4444',
  },
  messageText: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  messageTextSuccess: {
    color: '#4ade80',
  },
  messageTextError: {
    color: '#f87171',
  },
  navigationContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
    paddingHorizontal: 4,
  },
  navButton: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
  },
  navButtonActive: {
    backgroundColor: '#3b82f6',
    borderColor: 'rgba(255, 255, 255, 0.1)',
    shadowColor: '#3b82f6',
  },
  navButtonDisabled: {
    backgroundColor: 'rgba(107, 114, 128, 0.3)',
    borderColor: 'rgba(107, 114, 128, 0.2)',
    shadowColor: 'transparent',
  },
  navButtonText: {
    color: '#ffffff',
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 14,
    marginHorizontal: 8,
  },
  navButtonTextDisabled: {
    color: 'rgba(255, 255, 255, 0.5)',
  },
  navIcon: {
    fontSize: 16,
    color: '#ffffff',
  },
  navIconDisabled: {
    color: 'rgba(255, 255, 255, 0.5)',
  },

  // Clues Panel Styles
  cluesOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    zIndex: 1000,
  },
  cluesPanel: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: screenWidth * 0.85,
    height: '100%',
    backgroundColor: 'rgba(10, 31, 26, 0.98)',
    borderLeftWidth: 1,
    borderLeftColor: 'rgba(74, 222, 128, 0.3)',
    shadowColor: '#000000',
    shadowOffset: { width: -4, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 16,
  },
  cluesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingTop: StatusBar.currentHeight + 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(74, 222, 128, 0.2)',
    backgroundColor: 'rgba(74, 222, 128, 0.1)',
  },
  cluesTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#4ade80',
    textShadowColor: 'rgba(74, 222, 128, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  closeButton: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  closeButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  cluesContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  cluesSection: {
    marginBottom: 32,
  },
  cluesSectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 16,
    paddingBottom: 8,
    borderBottomWidth: 2,
    textAlign: 'center',
  },
  cluesSectionTitleAcross: {
    color: '#4ade80',
    borderBottomColor: 'rgba(74, 222, 128, 0.4)',
  },
  cluesSectionTitleDown: {
    color: '#3b82f6',
    borderBottomColor: 'rgba(59, 130, 246, 0.4)',
  },
  clueItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    borderLeftWidth: 4,
    shadowColor: 'rgba(0, 0, 0, 0.2)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  clueItemAcross: {
    borderLeftColor: '#4ade80',
  },
  clueItemDown: {
    borderLeftColor: '#3b82f6',
  },
  clueNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    shadowColor: 'rgba(0, 0, 0, 0.3)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  clueNumberAcross: {
    backgroundColor: '#4ade80',
  },
  clueNumberDown: {
    backgroundColor: '#3b82f6',
  },
  clueNumberText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '900',
  },
  clueText: {
    flex: 1,
    fontSize: 15,
    color: '#e5e5e5',
    lineHeight: 22,
    fontWeight: '400',
  },
});

export default function App() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [grid, setGrid] = useState([]);
  const [message, setMessage] = useState("");
  const [focusedCell, setFocusedCell] = useState(null);
  const [completedLevels, setCompletedLevels] = useState(new Set());
  const [showClues, setShowClues] = useState(false);
  const inputRefs = useRef({});
  const slideAnim = useRef(new Animated.Value(screenWidth)).current;

  const level = levels[levelIndex];

  useEffect(() => {
    initGrid(levelIndex);
    setMessage("");
    setFocusedCell(null);
    inputRefs.current = {};
    setShowClues(false);
  }, [levelIndex]);

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: showClues ? 0 : screenWidth,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [showClues]);

  function initGrid(idx) {
    const L = levels[idx];
    const g = Array.from({ length: L.rows }, () => Array(L.cols).fill(""));
    setGrid(g);
  }

  const getCellData = (r, c) => {
    for (const w of level.words) {
      for (let i = 0; i < w.answer.length; i++) {
        if (
          (w.direction === "across" && r === w.row && c === w.col + i) ||
          (w.direction === "down" && r === w.row + i && c === w.col)
        ) {
          return { letter: w.answer[i], number: i === 0 ? w.number : null };
        }
      }
    }
    return null;
  };

  const handleChange = (r, c, v) => {
    const ch = v.replace(/[^a-zA-Z]/g, "").toUpperCase().slice(0, 1);
    setGrid((prev) => {
      const copy = prev.map((row) => [...row]);
      copy[r][c] = ch;
      return copy;
    });

    if (ch) {
      const refKey = `${r}-${c}`;
      const keys = Object.keys(inputRefs.current);
      const idx = keys.indexOf(refKey);
      if (idx !== -1 && idx < keys.length - 1) {
        const nextKey = keys[idx + 1];
        inputRefs.current[nextKey]?.focus();
      }
    }
  };

  const checkAnswers = () => {
    const wrong = [];
    for (const w of level.words) {
      let filled = "";
      for (let i = 0; i < w.answer.length; i++) {
        if (w.direction === "across") {
          const r = w.row;
          const c = w.col + i;
          filled += (grid[r] && grid[r][c]) ? grid[r][c] : "";
        } else {
          const r = w.row + i;
          const c = w.col;
          filled += (grid[r] && grid[r][c]) ? grid[r][c] : "";
        }
      }
      if (filled !== w.answer) wrong.push(w.number);
    }

    if (wrong.length === 0) {
      setMessage("🎉 Perfect! Level completed successfully!");
      setCompletedLevels(prev => new Set(prev).add(levelIndex));
    } else {
      setMessage(`❌ Check clues: ${wrong.join(", ")}`);
    }
  };

  const resetLevel = () => {
    initGrid(levelIndex);
    setMessage("");
  };

  const gotoLevel = (idx) => {
    if (idx < 0 || idx >= levels.length) return;
    setLevelIndex(idx);
  };

  const getProgressWidth = () => {
    return ((levelIndex + 1) / levels.length) * 100;
  };

  const toggleClues = () => {
    setShowClues(!showClues);
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#0a1f1a" />

        <View style={styles.mainContent}>
          <ScrollView
            style={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 40 }}
          >
            {/* Header */}
            <View style={styles.headerContainer}>
              <View style={styles.headerTop}>
                <View style={styles.headerLeft}>
                  <View style={styles.iconContainer}>
                    <Text style={styles.iconText}>🌍</Text>
                  </View>
                  <View style={styles.titleContainer}>
                    <Text style={styles.headerTitle}>Environmental Crossword</Text>
                    <Text style={styles.levelText}>Level {level.level} of {levels.length}</Text>
                  </View>
                </View>

                <View style={styles.headerRight}>
                  {completedLevels.has(levelIndex) && (
                    <View style={styles.completionBadge}>
                      <Text style={styles.completionBadgeText}>✓ COMPLETE</Text>
                    </View>
                  )}
                  <TouchableOpacity style={styles.cluesButton} onPress={toggleClues}>
                    <Text style={styles.cluesButtonText}>?</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.progressBar}>
                <Animated.View
                  style={[
                    styles.progressFill,
                    { width: `${getProgressWidth()}%` }
                  ]}
                />
              </View>
            </View>

            {/* Grid */}
            <View style={styles.gridSection}>
              <ScrollView
                horizontal
                contentContainerStyle={styles.gridScrollContainer}
                showsHorizontalScrollIndicator={false}
              >
                <View style={styles.gridWrapper}>
                  {grid.map((rowArr, r) => (
                    <View key={r} style={styles.gridRow}>
                      {rowArr.map((_, c) => {
                        const cell = getCellData(r, c);
                        if (!cell) {
                          return <View key={c} style={styles.emptyCell} />;
                        }

                        const cellKey = `${r}-${c}`;
                        const isFocused = focusedCell === cellKey;

                        return (
                          <View
                            key={c}
                            style={[
                              styles.activeCell,
                              isFocused && styles.activeCellFocused
                            ]}
                          >
                            {cell.number && (
                              <Text style={styles.cellNumber}>
                                {cell.number}
                              </Text>
                            )}

                            <TextInput
                              ref={(ref) => (inputRefs.current[cellKey] = ref)}
                              value={grid[r][c] || ""}
                              onChangeText={(v) => handleChange(r, c, v)}
                              onFocus={() => setFocusedCell(cellKey)}
                              onBlur={() => setFocusedCell(null)}
                              maxLength={1}
                              style={styles.cellInput}
                              autoCapitalize="characters"
                              selectTextOnFocus={true}
                            />
                          </View>
                        );
                      })}
                    </View>
                  ))}
                </View>
              </ScrollView>
            </View>

            {/* Controls */}
            <View style={styles.controlsContainer}>
              <TouchableOpacity
                onPress={checkAnswers}
                style={styles.primaryButton}
                activeOpacity={0.8}
              >
                <Text style={styles.buttonIcon}>✓</Text>
                <Text style={styles.buttonText}>Check Answers</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={resetLevel}
                style={styles.secondaryButton}
                activeOpacity={0.8}
              >
                <Text style={styles.buttonIcon}>↻</Text>
                <Text style={styles.buttonText}>Reset</Text>
              </TouchableOpacity>
            </View>

            {/* Message */}
            {message ? (
              <View
                style={[
                  styles.messageContainer,
                  message.includes("🎉") ? styles.messageSuccess : styles.messageError
                ]}
              >
                <Text style={[
                  styles.messageText,
                  message.includes("🎉") ? styles.messageTextSuccess : styles.messageTextError
                ]}>
                  {message}
                </Text>
              </View>
            ) : null}

            {/* Navigation */}
            <View style={styles.navigationContainer}>
              <TouchableOpacity
                disabled={levelIndex === 0}
                onPress={() => gotoLevel(levelIndex - 1)}
                style={[
                  styles.navButton,
                  levelIndex === 0 ? styles.navButtonDisabled : styles.navButtonActive
                ]}
                activeOpacity={levelIndex === 0 ? 1 : 0.8}
              >
                <Text style={[
                  styles.navIcon,
                  levelIndex === 0 && styles.navIconDisabled
                ]}>←</Text>
                <Text style={[
                  styles.navButtonText,
                  levelIndex === 0 && styles.navButtonTextDisabled
                ]}>
                  Previous
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                disabled={levelIndex === levels.length - 1}
                onPress={() => {
                  if (!message.includes("🎉")) {
                    Alert.alert(
                      "Continue to Next Level?",
                      "You haven't completed this level yet. Continue anyway?",
                      [
                        { text: "Stay Here", style: "cancel" },
                        {
                          text: "Continue",
                          onPress: () => gotoLevel(levelIndex + 1),
                          style: "default"
                        },
                      ]
                    );
                  } else {
                    gotoLevel(levelIndex + 1);
                  }
                }}
                style={[
                  styles.navButton,
                  levelIndex === levels.length - 1 ? styles.navButtonDisabled : styles.navButtonActive
                ]}
                activeOpacity={levelIndex === levels.length - 1 ? 1 : 0.8}
              >
                <Text style={[
                  styles.navButtonText,
                  levelIndex === levels.length - 1 && styles.navButtonTextDisabled
                ]}>
                  Next
                </Text>
                <Text style={[
                  styles.navIcon,
                  levelIndex === levels.length - 1 && styles.navIconDisabled
                ]}>→</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>

        {/* Clues Panel Overlay */}
        {showClues && (
          <TouchableOpacity
            style={styles.cluesOverlay}
            activeOpacity={1}
            onPress={() => setShowClues(false)}
          >
            <Animated.View
              style={[
                styles.cluesPanel,
                {
                  transform: [{ translateX: slideAnim }]
                }
              ]}
            >
              <TouchableOpacity activeOpacity={1} onPress={() => {}}>
                {/* Header */}
                <View style={styles.cluesHeader}>
                  <Text style={styles.cluesTitle}>Clues</Text>
                  <TouchableOpacity
                    style={styles.closeButton}
                    onPress={() => setShowClues(false)}
                  >
                    <Text style={styles.closeButtonText}>✕</Text>
                  </TouchableOpacity>
                </View>

                {/* Content */}
                <ScrollView
                  style={styles.cluesContent}
                  showsVerticalScrollIndicator={false}
                >
                  {/* Across Clues */}
                  <View style={styles.cluesSection}>
                    <Text style={[styles.cluesSectionTitle, styles.cluesSectionTitleAcross]}>
                      Across
                    </Text>
                    {level.words
                      .filter((w) => w.direction === "across")
                      .map((w) => (
                        <View key={`across-${w.number}`} style={[styles.clueItem, styles.clueItemAcross]}>
                          <View style={[styles.clueNumber, styles.clueNumberAcross]}>
                            <Text style={styles.clueNumberText}>{w.number}</Text>
                          </View>
                          <Text style={styles.clueText}>{w.clue}</Text>
                        </View>
                      ))}
                  </View>

                  {/* Down Clues */}
                  <View style={styles.cluesSection}>
                    <Text style={[styles.cluesSectionTitle, styles.cluesSectionTitleDown]}>
                      Down
                    </Text>
                    {level.words
                      .filter((w) => w.direction === "down")
                      .map((w) => (
                        <View key={`down-${w.number}`} style={[styles.clueItem, styles.clueItemDown]}>
                          <View style={[styles.clueNumber, styles.clueNumberDown]}>
                            <Text style={styles.clueNumberText}>{w.number}</Text>
                          </View>
                          <Text style={styles.clueText}>{w.clue}</Text>
                        </View>
                      ))}
                  </View>
                </ScrollView>
              </TouchableOpacity>
            </Animated.View>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}