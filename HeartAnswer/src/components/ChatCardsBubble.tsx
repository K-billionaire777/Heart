import React, { useEffect, useRef, useMemo } from 'react';
import { View, Text, Image, StyleSheet, Animated } from 'react-native';
import { Colors, Typography, useTheme } from '../theme';
import { getCardImage } from '../data/tarotCards';
import type { TarotReading } from '../types';

type Props = {
  reading: TarotReading;
};

function createStyles(_mode: 'dark' | 'light') {
  return StyleSheet.create({
    container: {
      backgroundColor: Colors.bgBubbleAI,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: Colors.accentPinkDim,
      padding: 12,
    },
    cardsRow: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 6,
      flexWrap: 'wrap',
      marginBottom: 12,
    },
    miniCardWrapper: {
      alignItems: 'center',
      width: 68,
    },
    miniCard: {
      width: 48,
      height: 72,
      position: 'relative',
      borderRadius: 6,
      overflow: 'hidden',
    },
    cardFace: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      borderRadius: 6,
    },
    cardBack: {
      backgroundColor: Colors.accent,
      alignItems: 'center',
      justifyContent: 'center',
    },
    backInner: {
      width: '80%',
      height: '80%',
      borderRadius: 4,
      borderWidth: 1,
      borderColor: Colors.accentPinkBright,
      alignItems: 'center',
      justifyContent: 'center',
    },
    backSymbol: {
      fontSize: 20,
      color: Colors.textOnAccent,
      fontWeight: '700',
    },
    cardFront: {
      backgroundColor: Colors.bgCard,
      alignItems: 'center',
      justifyContent: 'center',
    },
    cardImg: {
      width: '100%',
      height: '100%',
      borderRadius: 6,
    },
    cardNameSmall: {
      ...Typography.tiny,
      color: Colors.textPrimary,
      textAlign: 'center',
      padding: 2,
    },
    cardLabel: {
      ...Typography.tiny,
      color: Colors.textMuted,
      marginTop: 2,
      textAlign: 'center',
      fontSize: 8,
    },
    cardOrientation: {
      ...Typography.tiny,
      color: Colors.accentGold,
      fontSize: 7,
      fontWeight: '600',
    },
    interpretationBox: {
      borderTopWidth: 1,
      borderTopColor: Colors.border,
      paddingTop: 10,
    },
    questionText: {
      ...Typography.caption,
      color: Colors.textSecondary,
      fontStyle: 'italic',
      marginBottom: 6,
    },
    interpretationText: {
      ...Typography.body,
      color: Colors.textMuted,
      lineHeight: 20,
    },
  });
}

export default function ChatCardsBubble({ reading }: Props) {
  const { mode } = useTheme();
  const styles = useMemo(() => createStyles(mode), [mode]);

  function MiniCard({
    card,
    index,
  }: {
    card: TarotReading['cards'][0];
    index: number;
  }) {
    const flipAnim = useRef(new Animated.Value(0)).current;
    const imgSource = getCardImage(card.id);

    useEffect(() => {
      const delay = 300 + index * 250;
      const timer = setTimeout(() => {
        Animated.spring(flipAnim, {
          toValue: 1,
          tension: 60,
          friction: 12,
          useNativeDriver: false,
        }).start();
      }, delay);
      return () => clearTimeout(timer);
    }, [index, flipAnim]);

    const frontRotateY = flipAnim.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: ['90deg', '90deg', '0deg'],
    });
    const backRotateY = flipAnim.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: ['0deg', '90deg', '90deg'],
    });
    const frontOpacity = flipAnim.interpolate({
      inputRange: [0, 0.4, 0.6, 1],
      outputRange: [0, 0, 1, 1],
    });
    const backOpacity = flipAnim.interpolate({
      inputRange: [0, 0.4, 0.6, 1],
      outputRange: [1, 1, 0, 0],
    });

    return (
      <View style={styles.miniCardWrapper}>
        <View style={styles.miniCard}>
          <Animated.View
            style={[
              styles.cardFace,
              styles.cardBack,
              {
                opacity: backOpacity,
                transform: [{ perspective: 600 }, { rotateY: backRotateY }],
              },
            ]}
          >
            <View style={styles.backInner}>
              <Text style={styles.backSymbol}>?</Text>
            </View>
          </Animated.View>
          <Animated.View
            style={[
              styles.cardFace,
              styles.cardFront,
              {
                opacity: frontOpacity,
                transform: [
                  { perspective: 600 },
                  { rotateY: frontRotateY },
                  ...(card.isReversed ? [{ rotate: '180deg' } as const] : []),
                ],
              },
            ]}
          >
            {imgSource ? (
              <Image source={imgSource} style={styles.cardImg} />
            ) : (
              <Text style={styles.cardNameSmall}>{card.name}</Text>
            )}
          </Animated.View>
        </View>
        <Text style={styles.cardLabel} numberOfLines={1}>
          {card.name}
        </Text>
        <Text style={styles.cardOrientation}>
          {card.isReversed ? 'Nguoc' : 'Xuoi'}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.cardsRow}>
        {reading.cards.map((card, i) => (
          <MiniCard key={card.id} card={card} index={i} />
        ))}
      </View>
      <View style={styles.interpretationBox}>
        <Text style={styles.questionText}>{reading.question}</Text>
        <Text style={styles.interpretationText}>{reading.interpretation}</Text>
      </View>
    </View>
  );
}
