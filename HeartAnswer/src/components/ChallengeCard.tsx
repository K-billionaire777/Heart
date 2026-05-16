import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Typography, useTheme } from '../theme';
import ProgressBar from './ProgressBar';
import type { Challenge } from '../types';

type Props = {
  challenge: Challenge;
  onPress: (challenge: Challenge) => void;
};

export default function ChallengeCard({ challenge, onPress }: Props) {
  const { mode } = useTheme();
  const completed = challenge.completedDayNumbers.length;
  const total = challenge.durationDays;
  const isActive = challenge.startDate !== null && !challenge.isCompleted;

  const statusLabel = challenge.isCompleted
    ? 'Đã hoàn thành'
    : isActive
    ? `Đang thực hiện · Ngày ${completed + 1}/${total}`
    : 'Chưa bắt đầu';

  const statusColor = challenge.isCompleted
    ? Colors.accentSuccess
    : isActive
    ? Colors.accent
    : Colors.textSecondary;

  const styles = useMemo(() => createStyles(mode), [mode]);

  return (
    <TouchableOpacity
      style={[styles.card, challenge.isCompleted && styles.cardCompleted]}
      onPress={() => onPress(challenge)}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <Text style={styles.title}>{challenge.title}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{total} ngày</Text>
        </View>
      </View>
      <Text style={styles.description} numberOfLines={2}>
        {challenge.description}
      </Text>
      <View style={styles.footer}>
        <Text style={[styles.status, { color: statusColor }]}>{statusLabel}</Text>
      </View>
      {isActive && (
        <ProgressBar current={completed} total={total} />
      )}
    </TouchableOpacity>
  );
}

function createStyles(_mode: 'dark' | 'light') {
  return StyleSheet.create({
    card: {
      backgroundColor: Colors.bgCard,
      borderRadius: 16,
      padding: 16,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    cardCompleted: {
      borderColor: Colors.accentSuccess,
      opacity: 0.8,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    title: {
      ...Typography.h3,
      color: Colors.textPrimary,
      flex: 1,
    },
    badge: {
      backgroundColor: Colors.accent + '22',
      borderRadius: 12,
      paddingHorizontal: 10,
      paddingVertical: 4,
    },
    badgeText: {
      ...Typography.tiny,
      color: Colors.accent,
      fontWeight: '600',
    },
    description: {
      ...Typography.caption,
      color: Colors.textSecondary,
      marginBottom: 12,
    },
    footer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    status: {
      ...Typography.caption,
      fontWeight: '600',
    },
  });
}
