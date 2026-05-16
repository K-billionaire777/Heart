import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, useTheme } from '../theme';
import type { ChatMessage } from '../types';
import ChatCardsBubble from './ChatCardsBubble';

type Props = {
  message: ChatMessage;
};

export default function ChatBubble({ message }: Props) {
  const isUser = message.role === 'user';
  const { mode } = useTheme();

  const styles = useMemo(() => createStyles(mode), [mode]);

  return (
    <View style={[styles.row, isUser ? styles.rowUser : styles.rowAI]}>
      <View
        style={[
          styles.bubble,
          isUser ? styles.bubbleUser : styles.bubbleAI,
          message.reading && styles.bubbleCards,
        ]}
      >
        {message.reading ? (
          <ChatCardsBubble reading={message.reading} />
        ) : (
          <Text style={[styles.text, isUser ? styles.textUser : styles.textAI]}>
            {message.content}
          </Text>
        )}
      </View>
    </View>
  );
}

function createStyles(_mode: 'dark' | 'light') {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      paddingHorizontal: 12,
      marginVertical: 4,
    },
    rowUser: {
      justifyContent: 'flex-end',
    },
    rowAI: {
      justifyContent: 'flex-start',
    },
    bubble: {
      maxWidth: '80%',
      borderRadius: 16,
      padding: 12,
    },
    bubbleUser: {
      backgroundColor: Colors.bgBubbleUser,
    },
    bubbleAI: {
      backgroundColor: Colors.bgBubbleAI,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    bubbleCards: {
      padding: 0,
      backgroundColor: 'transparent',
      borderWidth: 0,
      maxWidth: '95%',
    },
    text: {
      ...Typography.body,
      lineHeight: 21,
    },
    textUser: {
      color: Colors.textOnAccent,
    },
    textAI: {
      color: Colors.textPrimary,
    },
  });
}
