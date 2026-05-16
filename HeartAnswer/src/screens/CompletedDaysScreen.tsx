import React, { useCallback, useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Colors, Typography, useTheme } from '../theme';
import { getDayEntries } from '../services/storage';
import type { DayEntry } from '../types';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { ChallengeStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<ChallengeStackParamList, 'CompletedDays'>;

export default function CompletedDaysScreen({ route }: Props) {
  const { mode } = useTheme();
  const { challengeId, challengeTitle } = route.params;
  const [entries, setEntries] = useState<DayEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadEntries();
    }, [])
  );

  const loadEntries = async () => {
    setLoading(true);
    const all = await getDayEntries();
    const filtered = all
      .filter((e) => e.challengeId === challengeId && e.completed)
      .sort((a, b) => b.dayNumber - a.dayNumber)
      .slice(0, 7);
    setEntries(filtered);
    setLoading(false);
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
    });
  };

  const styles = useMemo(() => createStyles(mode), [mode]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.accent} />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>{challengeTitle}</Text>
        <Text style={styles.subtitle}>
          {entries.length} ngay da hoan thanh
        </Text>
      </View>

      {entries.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Chua co nhat ky nao</Text>
        </View>
      ) : (
        entries.map((entry) => (
          <View key={entry.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.dayBadge}>
                <Text style={styles.dayBadgeText}>Ngay {entry.dayNumber}</Text>
              </View>
              <Text style={styles.date}>{formatDate(entry.date)}</Text>
            </View>
            <Text style={styles.task} numberOfLines={2}>
              {entry.taskDescription}
            </Text>
            {entry.reflection && (
              <Text style={styles.reflection}>{entry.reflection}</Text>
            )}
            {entry.photoUri && (
              <View style={styles.photoWrap}>
                <Image source={{ uri: entry.photoUri }} style={styles.photo} />
              </View>
            )}
          </View>
        ))
      )}
    </ScrollView>
  );
}

function createStyles(_mode: 'dark' | 'light') {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.bg,
    },
    centered: {
      flex: 1,
      backgroundColor: Colors.bg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    content: {
      padding: 16,
      paddingBottom: 40,
      gap: 12,
    },
    header: {
      alignItems: 'center',
      paddingVertical: 16,
    },
    title: {
      ...Typography.h2,
      color: Colors.textPrimary,
      textAlign: 'center',
    },
    subtitle: {
      ...Typography.caption,
      color: Colors.textSecondary,
      marginTop: 4,
    },
    empty: {
      alignItems: 'center',
      paddingVertical: 60,
    },
    emptyText: {
      ...Typography.body,
      color: Colors.textSecondary,
    },
    card: {
      backgroundColor: Colors.bgCard,
      borderRadius: 16,
      padding: 16,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    dayBadge: {
      backgroundColor: Colors.accent + '33',
      borderRadius: 10,
      paddingHorizontal: 10,
      paddingVertical: 4,
    },
    dayBadgeText: {
      ...Typography.tiny,
      color: Colors.accent,
      fontWeight: '700',
    },
    date: {
      ...Typography.tiny,
      color: Colors.textSecondary,
    },
    task: {
      ...Typography.caption,
      color: Colors.textPrimary,
      marginBottom: 8,
      fontWeight: '500',
    },
    reflection: {
      ...Typography.caption,
      color: Colors.textMuted,
      lineHeight: 20,
      backgroundColor: Colors.bg,
      borderRadius: 10,
      padding: 10,
      marginTop: 4,
    },
    photoWrap: {
      marginTop: 10,
      borderRadius: 10,
      overflow: 'hidden',
    },
    photo: {
      width: '100%',
      height: 180,
      borderRadius: 10,
    },
  });
}
