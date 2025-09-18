import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
  Vibration,
  Platform
} from "react-native";

const { width, height } = Dimensions.get('window');

const questions = [
  { puzzle: "🌳✂️", answer: "Deforestation", options: ["Reforestation", "Deforestation", "Tree Cutting", "Soil Erosion"] },
  { puzzle: "🌍🔥", answer: "Global Warming", options: ["Acid Rain", "Global Warming", "Heatwave", "Climate Disaster"] },
  { puzzle: "🚗💨", answer: "Air Pollution", options: ["Ozone Layer", "Fog", "Air Pollution", "Dust"] },
  { puzzle: "🐢🥤", answer: "Plastic Pollution", options: ["Poaching", "Plastic Pollution", "Ocean Dumping", "Overfishing"] },
  { puzzle: "🌊⬆️🏝️", answer: "Rising Sea Levels", options: ["Flooding", "Oil Spill", "Soil Degradation", "Rising Sea Levels"] },
  { puzzle: "🐝❌", answer: "Bee Extinction", options: ["Bee Extinction", "Pesticides", "Poaching", "Biodiversity Loss"] },
  { puzzle: "🐘🎯", answer: "Poaching", options: ["Hunting", "Extinction", "Deforestation", "Poaching"] },
  { puzzle: "🏭💨🌍", answer: "Greenhouse Gas Emissions", options: ["Factories", "Air Pollution", "Greenhouse Gas Emissions", "Global Warming"] },
  { puzzle: "🗑️🌊", answer: "Ocean Dumping", options: ["Ocean Dumping", "Oil Spill", "Overfishing", "Plastic Pollution"] },
  { puzzle: "🧊🐧", answer: "Melting Ice / Polar Threats", options: ["Climate Change", "Sea Level Rise", "Melting Ice / Polar Threats", "Global Warming"] },
  { puzzle: "🏞️➡️🏙️", answer: "Urbanization", options: ["Urbanization", "Migration", "Industrialization", "Deforestation"] },
  { puzzle: "💡☀️", answer: "Renewable Energy (Solar Power)", options: ["Solar Power", "Nuclear Energy", "Hydro Power", "Wind Energy"] },
  { puzzle: "🛢️🌊", answer: "Oil Spill", options: ["Water Scarcity", "Oil Spill", "Ocean Dumping", "Tsunami"] },
  { puzzle: "🚰❌", answer: "Water Scarcity", options: ["Drought", "Water Scarcity", "Water Pollution", "Climate Change"] },
  { puzzle: "🐟🎣", answer: "Overfishing", options: ["Overfishing", "Fishing Ban", "Marine Life", "Plastic Pollution"] },
  { puzzle: "🌾💀", answer: "Soil Degradation", options: ["Soil Fertility", "Soil Degradation", "Desertification", "Flooding"] },
  { puzzle: "🔋♻️", answer: "E-Waste Management", options: ["E-Waste Management", "Battery Recycling", "Renewable Energy", "Sustainable Living"] },
  { puzzle: "🌧️⚡🏘️", answer: "Climate Change Disasters", options: ["Flooding", "Hurricane", "Climate Change Disasters", "Thunderstorm"] },
  { puzzle: "🗑️♻️", answer: "Recycling", options: ["Recycling", "Composting", "E-Waste", "Waste Disposal"] },
  { puzzle: "🚴‍♂️🌱", answer: "Eco-friendly Transport", options: ["Cycling", "Public Transport", "Eco-friendly Transport", "Green Living"] },
];

export default function App() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [selectedOption, setSelectedOption] = useState(null);

  // Animation refs
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const emojiScaleAnim = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const bounceAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Animate progress bar
    Animated.timing(progressAnim, {
      toValue: (currentQ + 1) / questions.length,
      duration: 800,
      useNativeDriver: false,
    }).start();

    // Animate emoji entrance
    Animated.sequence([
      Animated.timing(emojiScaleAnim, {
        toValue: 0.8,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.spring(emojiScaleAnim, {
        toValue: 1,
        tension: 150,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();

    // Slide in options
    Animated.timing(slideAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [currentQ]);

  const handleAnswer = (option, index) => {
    setSelectedOption(index);

    // Haptic feedback
    if (Platform.OS === 'ios') {
      Vibration.vibrate(50);
    }

    const isCorrect = option === questions[currentQ].answer;

    if (isCorrect) {
      setScore(score + 1);
      setFeedback("✨ Perfect! ✨");

      // Success animation
      Animated.sequence([
        Animated.spring(scaleAnim, {
          toValue: 1.1,
          tension: 150,
          friction: 3,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 150,
          friction: 3,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      setFeedback("🤔 Try again next time!");

      // Wrong answer shake
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: 1.05,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();
    }

    // Transition to next question
    setTimeout(() => {
      if (currentQ + 1 < questions.length) {
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start(() => {
          setCurrentQ(currentQ + 1);
          setFeedback("");
          setSelectedOption(null);
          slideAnim.setValue(0);
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }).start();
        });
      } else {
        setFinished(true);
      }
    }, 1500);
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 90) return "🌟 Eco Master! 🌟";
    if (percentage >= 70) return "🌱 Eco Warrior! 🌱";
    if (percentage >= 50) return "🌿 Eco Friend! 🌿";
    return "🌱 Eco Beginner! 🌱";
  };

  const getScoreColor = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 90) return "#FFD700";
    if (percentage >= 70) return "#4CAF50";
    if (percentage >= 50) return "#FF9800";
    return "#2196F3";
  };

  if (finished) {
    return (
      <View style={styles.container}>
        <Animated.View style={[styles.completionCard, { transform: [{ scale: scaleAnim }] }]}>
          <View style={styles.celebrationHeader}>
            <Text style={styles.congratsText}>🎉 Amazing Work! 🎉</Text>
            <Text style={styles.completionSubtitle}>You've completed the Environment Quiz!</Text>
          </View>

          <View style={styles.scoreCircle}>
            <Text style={styles.scoreLabel}>Your Score</Text>
            <Text style={[styles.finalScore, { color: getScoreColor() }]}>
              {score}/{questions.length}
            </Text>
            <Text style={[styles.percentageText, { color: getScoreColor() }]}>
              {Math.round((score / questions.length) * 100)}%
            </Text>
          </View>

          <View style={[styles.resultBadge, { backgroundColor: getScoreColor() + '20' }]}>
            <Text style={[styles.resultText, { color: getScoreColor() }]}>
              {getScoreMessage()}
            </Text>
          </View>

          <View style={styles.progressBarContainer}>
            <View style={styles.progressBarBg}>
              <Animated.View
                style={[
                  styles.progressBarFill,
                  {
                    width: `${(score / questions.length) * 100}%`,
                    backgroundColor: getScoreColor()
                  }
                ]}
              />
            </View>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{score}</Text>
              <Text style={styles.statLabel}>Correct</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{questions.length - score}</Text>
              <Text style={styles.statLabel}>Missed</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{questions.length}</Text>
              <Text style={styles.statLabel}>Total</Text>
            </View>
          </View>
        </Animated.View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Floating Header */}
      <View style={styles.floatingHeader}>
        <View style={styles.scoreDisplay}>
          <Text style={styles.scoreLabel}>Score</Text>
          <Animated.Text style={[styles.scoreValue, { transform: [{ scale: scaleAnim }] }]}>
            {score}
          </Animated.Text>
        </View>

        <View style={styles.progressSection}>
          <Text style={styles.questionCounter}>
            Question {currentQ + 1} of {questions.length}
          </Text>
          <View style={styles.progressBarBg}>
            <Animated.View
              style={[
                styles.progressBarFill,
                {
                  width: progressAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0%', '100%'],
                  })
                }
              ]}
            />
          </View>
        </View>
      </View>

      {/* Question Card */}
      <Animated.View
        style={[
          styles.questionCard,
          {
            opacity: fadeAnim,
            transform: [{ scale: bounceAnim }]
          }
        ]}
      >
        <Animated.Text
          style={[
            styles.puzzleEmoji,
            { transform: [{ scale: emojiScaleAnim }] }
          ]}
        >
          {questions[currentQ].puzzle}
        </Animated.Text>
        <Text style={styles.questionText}>
          What environmental issue does this represent?
        </Text>
        <View style={styles.questionDecoration}>
          <View style={styles.decorationDot} />
          <View style={styles.decorationDot} />
          <View style={styles.decorationDot} />
        </View>
      </Animated.View>

      {/* Options */}
      <Animated.View
        style={[
          styles.optionsContainer,
          {
            opacity: fadeAnim,
            transform: [{
              translateY: slideAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [50, 0],
              })
            }]
          }
        ]}
      >
        {questions[currentQ].options.map((opt, index) => (
          <Animated.View
            key={index}
            style={[
              { transform: [{
                translateY: slideAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [30 * (index + 1), 0],
                })
              }] }
            ]}
          >
            <TouchableOpacity
              style={[
                styles.option,
                selectedOption === index && styles.selectedOption
              ]}
              onPress={() => handleAnswer(opt, index)}
              activeOpacity={0.8}
            >
              <Text style={[
                styles.optionText,
                selectedOption === index && styles.selectedOptionText
              ]}>
                {opt}
              </Text>
              <View style={[
                styles.optionIndicator,
                selectedOption === index && styles.selectedIndicator
              ]}>
                <Text style={[
                  styles.indicatorText,
                  selectedOption === index && styles.selectedIndicatorText
                ]}>
                  {String.fromCharCode(65 + index)}
                </Text>
              </View>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </Animated.View>

      {/* Feedback */}
      {feedback ? (
        <Animated.View style={[
          styles.feedbackCard,
          feedback.includes('Perfect') ? styles.correctFeedback : styles.wrongFeedback,
          { transform: [{ scale: scaleAnim }] }
        ]}>
          <Text style={styles.feedbackText}>{feedback}</Text>
        </Animated.View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDF6E3", // Your specified background
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  floatingHeader: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 24,
    padding: 20,
    marginBottom: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#2E7D32",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 12,
    borderWidth: 1,
    borderColor: "rgba(76, 175, 80, 0.1)",
  },
  scoreDisplay: {
    alignItems: "center",
  },
  scoreLabel: {
    fontSize: 14,
    color: "#4CAF50",
    fontWeight: "600",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  scoreValue: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#2E7D32",
    marginTop: 4,
  },
  progressSection: {
    flex: 1,
    marginLeft: 20,
  },
  questionCounter: {
    fontSize: 16,
    color: "#4CAF50",
    fontWeight: "600",
    marginBottom: 8,
    textAlign: "center",
  },
  progressBarBg: {
    width: "100%",
    height: 8,
    backgroundColor: "rgba(76, 175, 80, 0.2)",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#4CAF50",
    borderRadius: 4,
  },
  questionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 10,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#2E7D32",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 25,
    elevation: 15,
    borderWidth: 1,
    borderColor: "rgba(76, 175, 80, 0.1)",
  },
  puzzleEmoji: {
    fontSize: 80,
    marginBottom: 20,
    textAlign: "center",
  },
  questionText: {
    fontSize: 20,
    color: "#2E4E2E",
    textAlign: "center",
    fontWeight: "600",
    lineHeight: 28,
    letterSpacing: 0.5,
  },
  questionDecoration: {
    flexDirection: "row",
    marginTop: 20,
    gap: 8,
  },
  decorationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#4CAF50",
    opacity: 0.6,
  },
  optionsContainer: {
    flex: 1,
    gap: 6,
  },
  option: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#2E7D32",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 8,
    borderWidth: 2,
    borderColor: "rgba(76, 175, 80, 0.1)",
    transform: [{ scale: 1 }],
  },
  selectedOption: {
    backgroundColor: "#E8F5E8",
    borderColor: "#4CAF50",
    shadowOpacity: 0.2,
  },
  optionText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2E4E2E",
    flex: 1,
    letterSpacing: 0.3,
  },
  selectedOptionText: {
    color: "#2E7D32",
  },
  optionIndicator: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(76, 175, 80, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 15,
  },
  selectedIndicator: {
    backgroundColor: "#4CAF50",
  },
  indicatorText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#4CAF50",
  },
  selectedIndicatorText: {
    color: "#FFFFFF",
  },
  feedbackCard: {
    marginTop: 30,
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 12,
  },
  correctFeedback: {
    backgroundColor: "#4CAF50",
  },
  wrongFeedback: {
    backgroundColor: "#FF7043",
  },
  feedbackText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    letterSpacing: 1,
  },
  completionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 32,
    padding: 40,
    alignItems: "center",
    marginHorizontal: 10,
    shadowColor: "#2E7D32",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.25,
    shadowRadius: 30,
    elevation: 20,
    borderWidth: 1,
    borderColor: "rgba(76, 175, 80, 0.1)",
  },
  celebrationHeader: {
    alignItems: "center",
    marginBottom: 30,
  },
  congratsText: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2E7D32",
    marginBottom: 8,
    textAlign: "center",
  },
  completionSubtitle: {
    fontSize: 16,
    color: "#4CAF50",
    fontWeight: "500",
    textAlign: "center",
  },
  scoreCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "#F8F9FA",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
    borderWidth: 4,
    borderColor: "#E8F5E8",
  },
  finalScore: {
    fontSize: 42,
    fontWeight: "bold",
    marginTop: 8,
  },
  percentageText: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 4,
  },
  resultBadge: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 30,
    marginBottom: 30,
  },
  resultText: {
    fontSize: 22,
    fontWeight: "bold",
  },
  progressBarContainer: {
    width: "100%",
    marginBottom: 30,
  },
  statsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    width: "100%",
  },
  statItem: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2E7D32",
  },
  statLabel: {
    fontSize: 14,
    color: "#4CAF50",
    fontWeight: "500",
    marginTop: 4,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: "rgba(76, 175, 80, 0.3)",
  },
});