import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  PanResponder,
  Dimensions,
  Animated,
  TouchableOpacity,
  StatusBar,
  Vibration,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");
const GAME_HEIGHT = height * 0.85;

// Simplified waste items with plastic focus
const WASTE_ITEMS = [
  { emoji: "🥤", name: "plastic cup", color: "#2196F3" },
  { emoji: "🍼", name: "bottle", color: "#03A9F4" },
  { emoji: "🛍️", name: "plastic bag", color: "#00BCD4" },
  { emoji: "🥛", name: "milk jug", color: "#4FC3F7" },
];

const FRUITS = [
  { emoji: "🍎", name: "apple", color: "#FF6B6B" },
  { emoji: "🍌", name: "banana", color: "#FFD93D" },
  { emoji: "🍊", name: "orange", color: "#FF8C00" },
  { emoji: "🍇", name: "grape", color: "#9C27B0" },
];

export default function EcoSortingGame() {
  const [item, setItem] = useState(null);
  const [bucketPos, setBucketPos] = useState({
    x: width / 2 - 35,
    y: GAME_HEIGHT - 100,
  });
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [particles, setParticles] = useState([]);
  const [combo, setCombo] = useState(0);
  const [level, setLevel] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const animationId = useRef(null);
  const bucketAnimation = useRef(new Animated.Value(1)).current;
  const scoreAnimation = useRef(new Animated.Value(1)).current;

  const getRandomX = () => Math.random() * (width - 60) + 30;

  const spawnItem = useCallback(() => {
    if (gameOver || isPaused) return;

    const isWaste = Math.random() > 0.5;
    const items = isWaste ? WASTE_ITEMS : FRUITS;
    const randomItem = items[Math.floor(Math.random() * items.length)];

    setItem({
      id: Date.now(),
      x: getRandomX(),
      y: -60,
      type: isWaste ? "waste" : "good",
      ...randomItem,
    });
  }, [gameOver, isPaused]);

  const createParticles = (x, y, isSuccess) => {
    const newParticles = [];
    for (let i = 0; i < 5; i++) {
      newParticles.push({
        id: Date.now() + i,
        x: x + Math.random() * 40 - 20,
        y: y + Math.random() * 40 - 20,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10 - 3,
        emoji: isSuccess ? "✨" : "💥",
        life: 30,
        scale: 0.8 + Math.random() * 0.4,
      });
    }
    setParticles((prev) => [...prev.slice(-15), ...newParticles]);
  };

  // Enhanced Pan Responder with smooth finger tracking
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => {
        // Animate bucket on touch
        Animated.spring(bucketAnimation, {
          toValue: 1.1,
          useNativeDriver: true,
          tension: 300,
          friction: 8,
        }).start();
      },
      onPanResponderMove: (evt, gesture) => {
        // Smooth finger following with constraints
        const touchX = evt.nativeEvent.pageX;
        const touchY = evt.nativeEvent.pageY - 100; // Account for header

        const newX = Math.max(35, Math.min(width - 35, touchX - 35));
        const newY = Math.max(100, Math.min(GAME_HEIGHT - 70, touchY));

        setBucketPos({ x: newX, y: newY });
      },
      onPanResponderRelease: () => {
        Animated.spring(bucketAnimation, {
          toValue: 1,
          useNativeDriver: true,
          tension: 300,
          friction: 8,
        }).start();
      },
    }),
  ).current;

  // Simplified game loop
  useEffect(() => {
    const update = () => {
      if (gameOver || isPaused) return;

      setItem((prev) => {
        if (!prev) return null;

        const fallSpeed = 4 + level * 0.5;
        const newY = prev.y + fallSpeed;

        // Collision detection
        const itemCenterX = prev.x + 30;
        const itemCenterY = newY + 30;
        const bucketCenterX = bucketPos.x + 35;
        const bucketCenterY = bucketPos.y + 35;

        const distance = Math.sqrt(
          Math.pow(itemCenterX - bucketCenterX, 2) +
            Math.pow(itemCenterY - bucketCenterY, 2),
        );

        if (distance < 50) {
          if (prev.type === "waste") {
            const points = 10 + combo * 2;
            setScore((s) => s + points);
            setCombo((c) => c + 1);
            createParticles(itemCenterX, itemCenterY, true);
            Animated.spring(scoreAnimation, {
              toValue: 1.2,
              useNativeDriver: true,
              tension: 300,
              friction: 8,
            }).start(() => {
              Animated.spring(scoreAnimation, {
                toValue: 1,
                useNativeDriver: true,
                tension: 300,
                friction: 8,
              }).start();
            });
            Vibration.vibrate(30);
          } else {
            setLives((l) => l - 1);
            setCombo(0);
            createParticles(itemCenterX, itemCenterY, false);
            Vibration.vibrate([50, 30, 50]);
          }
          setTimeout(spawnItem, 600);
          return null;
        }

        if (newY >= GAME_HEIGHT) {
          if (prev.type === "waste") {
            setLives((l) => l - 1);
            setCombo(0);
            Vibration.vibrate([50, 30, 50]);
          }
          setTimeout(spawnItem, 600);
          return null;
        }

        return { ...prev, y: newY };
      });

      // Update particles
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx * 0.9,
            y: p.y + p.vy * 0.9,
            vy: p.vy + 0.3,
            life: p.life - 1,
            scale: p.scale * 0.99,
          }))
          .filter((p) => p.life > 0),
      );

      animationId.current = requestAnimationFrame(update);
    };

    animationId.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animationId.current);
  }, [bucketPos, score, gameOver, isPaused, combo, level, spawnItem]);

  // Level progression
  useEffect(() => {
    setLevel(Math.floor(score / 80) + 1);
  }, [score]);

  // Game over handling
  useEffect(() => {
    if (lives <= 0) {
      setGameOver(true);
      Vibration.vibrate([100, 50, 100]);
    }
  }, [lives]);

  // Initial spawn
  useEffect(() => {
    const timer = setTimeout(spawnItem, 1500);
    return () => clearTimeout(timer);
  }, [spawnItem]);

  const restartGame = () => {
    setScore(0);
    setLives(3);
    setLevel(1);
    setCombo(0);
    setGameOver(false);
    setIsPaused(false);
    setItem(null);
    setParticles([]);
    setBucketPos({ x: width / 2 - 35, y: GAME_HEIGHT - 100 });
    setTimeout(spawnItem, 1500);
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />

      {/* Clean Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View style={styles.stat}>
            <Ionicons name="trophy" size={20} color="#4A90E2" />
            <Animated.Text
              style={[
                styles.statText,
                { transform: [{ scale: scoreAnimation }] },
              ]}
            >
              {score}
            </Animated.Text>
          </View>

          <View style={styles.centerStat}>
            <Text style={styles.levelText}>Level {level}</Text>
            {combo > 1 && <Text style={styles.comboText}>x{combo} Combo!</Text>}
          </View>

          <View style={styles.stat}>
            <Ionicons name="heart" size={20} color="#E74C3C" />
            <Text style={styles.statText}>{lives}</Text>
          </View>
        </View>

        <TouchableOpacity onPress={togglePause} style={styles.pauseBtn}>
          <Ionicons
            name={isPaused ? "play" : "pause"}
            size={18}
            color="#6C757D"
          />
        </TouchableOpacity>
      </View>

      {/* Game Area */}
      <View
        style={[styles.gameArea, { height: GAME_HEIGHT }]}
        {...panResponder.panHandlers}
      >
        {/* Simple Instructions */}
        <View style={styles.instructions}>
          <Text style={styles.instructionText}>
            ♻️ Catch plastic waste, avoid fruits!
          </Text>
        </View>

        {/* Falling Item */}
        {item && !isPaused && (
          <View
            style={[
              styles.item,
              {
                left: item.x,
                top: item.y,
                backgroundColor: item.color,
              },
            ]}
          >
            <Text style={styles.itemEmoji}>{item.emoji}</Text>
          </View>
        )}

        {/* Particles */}
        {particles.map((particle) => (
          <View
            key={particle.id}
            style={[
              styles.particle,
              {
                left: particle.x,
                top: particle.y,
                opacity: particle.life / 30,
                transform: [{ scale: particle.scale }],
              },
            ]}
          >
            <Text style={styles.particleEmoji}>{particle.emoji}</Text>
          </View>
        ))}

        {/* Bucket */}
        <Animated.View
          style={[
            styles.bucket,
            {
              left: bucketPos.x,
              top: bucketPos.y,
              transform: [{ scale: bucketAnimation }],
            },
          ]}
        >
          <Ionicons name="basket" size={32} color="#FFFFFF" />
        </Animated.View>

        {/* Pause Overlay */}
        {isPaused && (
          <View style={styles.pauseOverlay}>
            <View style={styles.pauseContent}>
              <Ionicons name="pause-circle" size={60} color="#FFFFFF" />
              <Text style={styles.pauseTitle}>Paused</Text>
              <TouchableOpacity onPress={togglePause} style={styles.resumeBtn}>
                <Text style={styles.resumeBtnText}>Resume</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      {/* Game Over Modal */}
      {gameOver && (
        <View style={styles.gameOverOverlay}>
          <View style={styles.gameOverModal}>
            <Text style={styles.gameOverEmoji}>♻️</Text>
            <Text style={styles.gameOverTitle}>Game Over!</Text>
            <Text style={styles.gameOverScore}>Score: {score}</Text>
            <Text style={styles.gameOverLevel}>Level: {level}</Text>
            <Text style={styles.gameOverMsg}>
              Every plastic item counts for our planet!
            </Text>
            <TouchableOpacity onPress={restartGame} style={styles.playAgainBtn}>
              <Ionicons name="refresh" size={20} color="#FFFFFF" />
              <Text style={styles.playAgainText}>Play Again</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  header: {
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E9ECEF",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  stat: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F9FA",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    minWidth: 70,
    justifyContent: "center",
  },
  statText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#495057",
    marginLeft: 6,
  },
  centerStat: {
    alignItems: "center",
  },
  levelText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#495057",
  },
  comboText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#28A745",
    marginTop: 2,
  },
  pauseBtn: {
    position: "absolute",
    top: 55,
    right: 20,
    padding: 8,
    backgroundColor: "#F8F9FA",
    borderRadius: 15,
  },
  gameArea: {
    flex: 1,
    backgroundColor: "#F0F8FF",
    position: "relative",
  },
  instructions: {
    position: "absolute",
    top: 20,
    left: 20,
    right: 20,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#E9ECEF",
    zIndex: 1,
  },
  instructionText: {
    textAlign: "center",
    fontSize: 14,
    fontWeight: "500",
    color: "#6C757D",
  },
  item: {
    position: "absolute",
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemEmoji: {
    fontSize: 28,
  },
  particle: {
    position: "absolute",
    width: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  particleEmoji: {
    fontSize: 12,
  },
  bucket: {
    position: "absolute",
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#28A745",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 8,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  pauseOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    alignItems: "center",
    justifyContent: "center",
  },
  pauseContent: {
    alignItems: "center",
  },
  pauseTitle: {
    fontSize: 24,
    fontWeight: "600",
    color: "#FFFFFF",
    marginTop: 10,
    marginBottom: 20,
  },
  resumeBtn: {
    backgroundColor: "#28A745",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
  },
  resumeBtnText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  gameOverOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    alignItems: "center",
    justifyContent: "center",
  },
  gameOverModal: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 40,
    borderRadius: 20,
    paddingHorizontal: 30,
    paddingVertical: 40,
    alignItems: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 15,
  },
  gameOverEmoji: {
    fontSize: 60,
    marginBottom: 15,
  },
  gameOverTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#495057",
    marginBottom: 10,
  },
  gameOverScore: {
    fontSize: 18,
    fontWeight: "600",
    color: "#28A745",
    marginBottom: 5,
  },
  gameOverLevel: {
    fontSize: 16,
    color: "#6C757D",
    marginBottom: 15,
  },
  gameOverMsg: {
    fontSize: 14,
    color: "#6C757D",
    textAlign: "center",
    marginBottom: 25,
    lineHeight: 20,
  },
  playAgainBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#28A745",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  playAgainText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
    marginLeft: 8,
  },
});
