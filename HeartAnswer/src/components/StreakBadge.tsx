import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, useTheme } from '../theme';

type Props = {
  currentStreak: number;
  longestStreak: number;
};

export default function StreakBadge({ currentStreak, longestStreak }: Props) {
  const { mode } = useTheme();

  const styles = useMemo(() => createStyles(mode), [mode]);

  return (
    <View style={styles.container}>
      <View style={styles.flameContainer}>
        <View style={styles.streakIcon}>
          <Text style={styles.streakIconText}>S</Text>
        </View>
        <View style={styles.streakInfo}>
          <Text style={styles.currentStreak}>{currentStreak}</Text>
          <Text style={styles.streakLabel}>ngay lien tiep</Text>
        </View>
      </View>
      <View style={styles.divider} />
      <View style={styles.longestInfo}>
        <Text style={styles.longestValue}>{longestStreak}</Text>
        <Text style={styles.longestLabel}>ky luc</Text>
      </View>
    </View>
  );
}

function createStyles(_mode: 'dark' | 'light') {
  return StyleSheet.create({
    container: {
      backgroundColor: Colors.bgCard,
      borderRadius: 16,
      padding: 16,
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: Colors.accentGold,
    },
    flameContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
    },
    streakIcon: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: Colors.accentGold + '33',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    streakIconText: {
      fontSize: 16,
      fontWeight: '800',
      color: Colors.accentGold,
    },
    streakInfo: {
      flex: 1,
    },
    currentStreak: {
      ...Typography.h2,
      color: Colors.accentGold,
    },
    streakLabel: {
      ...Typography.caption,
      color: Colors.textSecondary,
    },
    divider: {
      width: 1,
      height: 40,
      backgroundColor: Colors.border,
      marginHorizontal: 16,
    },
    longestInfo: {
      alignItems: 'center',
    },
    longestValue: {
      ...Typography.h3,
      color: Colors.textSecondary,
    },
    longestLabel: {
      ...Typography.tiny,
      color: Colors.textSecondary,
    },
  });
}
