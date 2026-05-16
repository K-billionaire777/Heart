import React, { useState, useRef, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Colors, Typography, useTheme } from '../theme';
import ChatBubble from '../components/ChatBubble';
import ChatTypingIndicator from '../components/ChatTypingIndicator';
import ChatBottomBar from '../components/ChatBottomBar';
import { drawCards, createReading } from '../services/tarotService';
import { saveReading, getUserStats, updateUserStats } from '../services/storage';
import { useHaptics } from '../hooks/useHaptics';
import { useAudio } from '../hooks/useAudio';
import type { ChatMessage, TarotReading } from '../types';

let msgId = 0;
function nextId(): string {
  msgId += 1;
  return `msg_${Date.now()}_${msgId}`;
}

export default function ChatScreen() {
  const { mode } = useTheme();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [cardCount, setCardCount] = useState<number>(3);
  const haptics = useHaptics();
  const audio = useAudio();
  const flatListRef = useRef<FlatList>(null);

  const handleSend = useCallback(async () => {
    const text = input.trim();
    if (!text) return;

    haptics.cardShuffle();
    setInput('');

    const userMsg: ChatMessage = {
      id: nextId(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);

    setTimeout(async () => {
      setIsTyping(true);

      const cards = drawCards(cardCount, 'full');
      const reading = createReading(text, cards);

      await saveReading(reading);
      const stats = await getUserStats();
      await updateUserStats({ totalReadings: stats.totalReadings + 1 });

      haptics.readingResult();
      audio.playFlip();

      const aiMsg: ChatMessage = {
        id: nextId(),
        role: 'ai',
        content: reading.interpretation,
        timestamp: Date.now(),
        reading,
      };

      setIsTyping(false);
      setMessages((prev) => [...prev, aiMsg]);
    }, 600);
  }, [input, cardCount, haptics]);

  const renderItem = useCallback(
    ({ item }: { item: ChatMessage }) => <ChatBubble message={item} />,
    []
  );

  const keyExtractor = useCallback((item: ChatMessage) => item.id, []);

  const styles = useMemo(() => createStyles(mode), [mode]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tarot</Text>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        style={styles.list}
        data={messages}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        onContentSizeChange={() => {
          if (messages.length > 0) {
            setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
          }
        }}
        ListEmptyComponent={
          <View style={styles.welcome}>
            <View style={styles.welcomeLogo}>
              <Text style={styles.welcomeLogoText}>HA</Text>
            </View>
            <Text style={styles.welcomeTitle}>Tarot</Text>
          </View>
        }
        ListFooterComponent={isTyping ? <ChatTypingIndicator /> : null}
      />

      {/* Bottom bar */}
      <ChatBottomBar
        cardCount={cardCount}
        onCardCountChange={setCardCount}
        input={input}
        onInputChange={setInput}
        onSend={handleSend}
        disabled={!input.trim()}
      />
    </KeyboardAvoidingView>
  );
}

function createStyles(_mode: 'dark' | 'light') {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.bg,
    },
    header: {
      paddingTop: 54,
      paddingBottom: 14,
      paddingHorizontal: 16,
      alignItems: 'center',
    },
    headerTitle: {
      fontSize: 22,
      fontWeight: '400',
      color: Colors.accent,
      letterSpacing: 0.5,
    },
    list: {
      flex: 1,
    },
    listContent: {
      paddingVertical: 8,
    },
    welcome: {
      alignItems: 'center',
      paddingTop: 60,
      paddingHorizontal: 32,
    },
    welcomeLogo: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: Colors.accent,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
    },
    welcomeLogoText: {
      fontSize: 28,
      fontWeight: '800',
      color: Colors.textOnAccent,
    },
    welcomeTitle: {
      ...Typography.h1,
      color: Colors.accent,
    },
  });
}
