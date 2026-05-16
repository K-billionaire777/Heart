import React, { useEffect, useRef, useMemo } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { Colors, useTheme } from '../theme';

export default function ChatTypingIndicator() {
  const { mode } = useTheme();
  const dots = [useRef(new Animated.Value(0)).current, useRef(new Animated.Value(0)).current, useRef(new Animated.Value(0)).current];

  useEffect(() => {
    const animations = dots.map((dot, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 200),
          Animated.timing(dot, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(dot, {
            toValue: 0,
            duration: 400,
            useNativeDriver: true,
          }),
        ])
      )
    );
    Animated.parallel(animations).start();
    return () => {
      animations.forEach((a) => a.stop());
    };
  }, [dots]);

  const styles = useMemo(() => createStyles(mode), [mode]);

  return (
    <View style={styles.container}>
      <View style={styles.bubble}>
        {dots.map((dot, i) => (
          <Animated.View
            key={i}
            style={[
              styles.dot,
              {
                opacity: dot.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.3, 1],
                }),
                transform: [
                  {
                    translateY: dot.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, -4],
                    }),
                  },
                ],
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

function createStyles(_mode: 'dark' | 'light') {
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      paddingHorizontal: 12,
      marginVertical: 4,
    },
    bubble: {
      flexDirection: 'row',
      gap: 4,
      backgroundColor: Colors.bgBubbleAI,
      borderRadius: 16,
      padding: 12,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: Colors.accent,
    },
  });
}
