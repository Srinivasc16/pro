import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Modal,
  SafeAreaView,
  ActivityIndicator,
  Animated,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width, height } = Dimensions.get('window');

export default function EnvironmentChatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const flatListRef = useRef(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Environment-related keywords to filter questions
  const environmentKeywords = [
    'environment', 'climate', 'pollution', 'recycling', 'sustainability', 'green',
    'eco', 'carbon', 'renewable', 'solar', 'wind', 'water', 'air', 'earth',
    'nature', 'conservation', 'biodiversity', 'ecosystem', 'greenhouse', 'global warming',
    'deforestation', 'plastic', 'waste', 'energy', 'emission', 'organic', 'forest',
    'ocean', 'wildlife', 'clean', 'save', 'protect', 'planet'
  ];

  // Pulse animation for FAB
  useEffect(() => {
    const pulse = () => {
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]).start(() => pulse());
    };
    pulse();
  }, []);

  const isEnvironmentRelated = (text) => {
    const lowercaseText = text.toLowerCase();
    return environmentKeywords.some(keyword => lowercaseText.includes(keyword));
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    // Check if question is environment-related
    if (!isEnvironmentRelated(input)) {
      const errorMessage = {
        role: "assistant",
        content: "🌱 I'm your Environment Helper! I specialize in environmental topics like:\n\n🌿 Climate & sustainability\n♻️ Recycling & waste reduction\n🌊 Conservation & biodiversity\n⚡ Clean energy solutions\n🌍 Eco-friendly practices\n\nPlease ask me something about protecting our planet! 🌎"
      };
      setMessages((prev) => [...prev, { role: "user", content: input }, errorMessage]);
      setInput("");
      setTimeout(() => scrollToBottom(), 100);
      return;
    }

    // Add user message
    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    setTimeout(() => scrollToBottom(), 100);

    try {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer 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`,
        },
        body: JSON.stringify({
          model: "openai/gpt-3.5-turbo",
          messages: [
            {
              role: "system",
              content: "You are an expert environmental assistant. Provide helpful, accurate, and inspiring information about environmental topics. Use emojis appropriately and keep responses engaging but concise. Focus on actionable advice and positive solutions for environmental challenges."
            },
            ...messages,
            userMessage
          ],
        }),
      });

      const data = await response.json();
      const aiMessage = {
        role: "assistant",
        content: data.choices?.[0]?.message?.content || "🌍 I apologize, but I couldn't generate a response right now. Please try asking another environmental question!",
      };
      setMessages((prev) => [...prev, aiMessage]);
      setTimeout(() => scrollToBottom(), 100);
    } catch (error) {
      console.error("Chatbot error:", error);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "🌿 Oops! Something went wrong. Please check your connection and try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const scrollToBottom = () => {
    if (flatListRef.current) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  };

  const openChatbot = () => {
    setIsVisible(true);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();

    if (messages.length === 0) {
      // Welcome message with delay for better UX
      setTimeout(() => {
        setMessages([{
          role: "assistant",
          content: "🌱 Welcome to your Environment Helper! \n\nI'm here to help you make our planet greener! Ask me about:\n\n🌍 Climate action & solutions\n♻️ Sustainable living tips\n🌿 Eco-friendly practices\n⚡ Renewable energy\n🐾 Wildlife conservation\n🌊 Ocean & water protection\n\nWhat environmental topic interests you today? 🌎✨"
        }]);
      }, 300);
    }
  };

  const closeChatbot = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setIsVisible(false));
  };

  const renderMessage = ({ item, index }) => (
    <Animated.View
      style={[
        styles.messageBubble,
        item.role === "user" ? styles.userBubble : styles.botBubble,
        {
          opacity: fadeAnim,
          transform: [{
            translateY: fadeAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [20, 0]
            })
          }]
        }
      ]}
    >
      <Text style={[
        styles.messageText,
        item.role === "user" ? styles.userText : styles.botText
      ]}>
        {item.content}
      </Text>
    </Animated.View>
  );

  return (
    <>
      {/* Enhanced Floating Action Button */}
      <Animated.View style={[styles.fabContainer, { transform: [{ scale: pulseAnim }] }]}>
        <TouchableOpacity style={styles.fab} onPress={openChatbot} activeOpacity={0.8}>
          <View style={styles.fabInner}>
            <Ionicons name="leaf" size={28} color="#fff" />
          </View>
          <View style={styles.fabRing} />
        </TouchableOpacity>
      </Animated.View>

      {/* Enhanced Chatbot Modal */}
      <Modal
        visible={isVisible}
        animationType="slide"
        transparent={false}
        onRequestClose={closeChatbot}
        statusBarTranslucent
      >
        <SafeAreaView style={styles.modalContainer}>
          <KeyboardAvoidingView
            style={styles.chatContainer}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 25}
          >
            {/* Enhanced Header */}
            <View style={styles.header}>
              <View style={styles.headerContent}>
                <View style={styles.iconContainer}>
                  <Ionicons name="leaf" size={26} color="#2E7D32" />
                </View>
                <View>
                  <Text style={styles.headerTitle}>Environment ChatBot</Text>
                  <Text style={styles.headerSubtitle}>Your companion 🌱</Text>
                </View>
              </View>
              <TouchableOpacity onPress={closeChatbot} style={styles.closeButton} activeOpacity={0.7}>
                <Ionicons name="close" size={26} color="#666" />
              </TouchableOpacity>
            </View>

            {/* Messages with better spacing */}
            <FlatList
              ref={flatListRef}
              data={messages}
              keyExtractor={(_, index) => index.toString()}
              renderItem={renderMessage}
              style={styles.messagesList}
              contentContainerStyle={styles.messagesContent}
              showsVerticalScrollIndicator={false}
              onContentSizeChange={scrollToBottom}
            />

            {/* Enhanced Loading indicator */}
            {loading && (
              <Animated.View style={[styles.loadingContainer, { opacity: fadeAnim }]}>
                <View style={styles.loadingBubble}>
                  <ActivityIndicator size="small" color="#2E7D32" />
                  <Text style={styles.loadingText}>Environment Helper is thinking...</Text>
                </View>
              </Animated.View>
            )}

            {/* Enhanced Input Area */}
            <View style={styles.inputContainer}>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  value={input}
                  onChangeText={setInput}
                  placeholder="Ask about environment, climate..."
                  placeholderTextColor="#8BC34A"
                  multiline
                  maxLength={500}
                  returnKeyType="send"
                  onSubmitEditing={sendMessage}
                />
                <TouchableOpacity
                  onPress={sendMessage}
                  style={[
                    styles.sendButton,
                    {
                      opacity: loading || !input.trim() ? 0.5 : 1,
                      backgroundColor: input.trim() ? '#4CAF50' : '#A5D6A7'
                    }
                  ]}
                  disabled={loading || !input.trim()}
                  activeOpacity={0.8}
                >
                  <Ionicons name="send" size={22} color="#fff" />
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  fabContainer: {
    position: "absolute",
    bottom: 30,
    right: 30,
    zIndex: 1000,
  },
  fab: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: "#4CAF50",
    justifyContent: "center",
    alignItems: "center",
    elevation: 12,
    shadowColor: "#2E7D32",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  fabInner: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: "#4CAF50",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
  },
  fabRing: {
    position: "absolute",
    width: 65,
    height: 65,
    borderRadius: 32.5,
    borderWidth: 2,
    borderColor: "#81C784",
    opacity: 0.6,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#FDF6E3", // Your specified background color
  },
  chatContainer: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop:50,
    paddingBottom:25,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E8F5E8",
    elevation: 4,
    shadowColor: "#2E7D32",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "#E8F5E8",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2E7D32",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#66BB6A",
    marginTop: 2,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 10,
  },
  messageBubble: {
    padding: 16,
    marginVertical: 6,
    borderRadius: 24,
    maxWidth: "85%",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  userBubble: {
    backgroundColor: "#4CAF50",
    alignSelf: "flex-end",
    borderBottomRightRadius: 8,
  },
  botBubble: {
    backgroundColor: "#FFFFFF",
    alignSelf: "flex-start",
    borderBottomLeftRadius: 8,
    borderWidth: 1,
    borderColor: "#E8F5E8",
  },
  messageText: {
    fontSize: 16,
    lineHeight: 24,
  },
  userText: {
    color: "#FFFFFF",
    fontWeight: "500",
  },
  botText: {
    color: "#2E4E2E",
  },
  loadingContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  loadingBubble: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 24,
    alignSelf: "flex-start",
    maxWidth: "70%",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    borderWidth: 1,
    borderColor: "#E8F5E8",
  },
  loadingText: {
    marginLeft: 12,
    color: "#2E7D32",
    fontSize: 15,
    fontWeight: "500",
  },
  inputContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: Platform.OS === "ios" ? 20 : 10,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E8F5E8",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "#F1F8E9",
    borderRadius: 28,
    paddingHorizontal: 4,
    paddingVertical: 4,
    elevation: 2,
    shadowColor: "#2E7D32",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  input: {
    flex: 1,
    paddingHorizontal: 18,
    paddingVertical: 1,
    fontSize: 16,
    maxHeight: 120,
    color: "#2E4E2E",
    fontWeight: "500",
  },
  sendButton: {
    marginLeft: 8,
    marginRight: 4,
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#2E7D32",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
});