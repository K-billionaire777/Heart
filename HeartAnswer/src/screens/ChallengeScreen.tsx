import React, { useCallback, useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Colors, Typography, useTheme } from '../theme';
import ChallengeCard from '../components/ChallengeCard';
import { challengeTemplates } from '../data/challengeTemplates';
import {
  getChallenges,
  saveChallenge,
  getActiveChallenge,
} from '../services/storage';
import { createChallenge, getCurrentDay } from '../services/challengeService';
import { getTaskForDay } from '../services/taskService';
import type { Challenge } from '../types';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { ChallengeStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<ChallengeStackParamList, 'ChallengeList'>;

export default function ChallengeScreen({ navigation }: Props) {
  const { mode } = useTheme();
  const [activeChallenge, setActiveChallenge] = useState<Challenge | null>(null);
  const [completedChallenges, setCompletedChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    setLoading(true);
    const all = await getChallenges();
    const active = all.find((c) => !c.isCompleted) ?? null;
    const completed = all.filter((c) => c.isCompleted);
    setActiveChallenge(active);
    setCompletedChallenges(completed);
    setLoading(false);
  };

  const handleStartChallenge = async (templateId: string) => {
    const template = challengeTemplates.find((t) => t.id === templateId);
    if (!template) return;

    if (activeChallenge) {
      Alert.alert(
        'Dang co thu thach',
        `Ban dang thuc hien "${activeChallenge.title}". Bat dau thu thach moi se thay the thu thach hien tai.`,
        [
          { text: 'Huy', style: 'cancel' },
          { text: 'Bat dau moi', onPress: () => startNew(template) },
        ]
      );
    } else {
      startNew(template);
    }
  };

  const startNew = async (template: (typeof challengeTemplates)[number]) => {
    const challenge = createChallenge(
      template.id,
      template.title,
      template.description,
      template.durationDays,
      template.category
    );
    await saveChallenge(challenge);
    setActiveChallenge(challenge);
  };

  const handlePressChallenge = (challenge: Challenge) => {
    if (challenge.isCompleted) {
      navigation.navigate('CompletedDays', {
        challengeId: challenge.id,
        challengeTitle: challenge.title,
      });
      return;
    }

    const dayNumber = getCurrentDay(challenge);
    const task = getTaskForDay(challenge.id, dayNumber, challenge.category);

    navigation.navigate('DayEntry', {
      challengeId: challenge.id,
      dayNumber,
      taskDescription: task,
    });
  };

  const availableTemplates = challengeTemplates.filter(
    (t) => !activeChallenge || activeChallenge.templateId !== t.id
  );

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
        <Text style={styles.headerTitle}>Thu Thach</Text>
        <Text style={styles.headerSubtitle}>
          Xay dung thoi quen tich cuc moi ngay
        </Text>
      </View>

      {activeChallenge && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dang Thuc Hien</Text>
          <ChallengeCard
            challenge={activeChallenge}
            onPress={handlePressChallenge}
          />
          <TouchableOpacity
            style={styles.taskButton}
            onPress={() => handlePressChallenge(activeChallenge)}
          >
            <Text style={styles.taskButtonText}>
              Lam Nhiem Vu Hom Nay
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {availableTemplates.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {activeChallenge ? 'Thu Thach Khac' : 'Bat Dau Hanh Trinh'}
          </Text>
          {availableTemplates.map((template) => (
            <View key={template.id} style={styles.templateCard}>
              <View style={styles.templateHeader}>
                <Text style={styles.templateTitle}>{template.title}</Text>
                <View style={styles.durationBadge}>
                  <Text style={styles.durationText}>
                    {template.durationDays} ngay
                  </Text>
                </View>
              </View>
              <Text style={styles.templateDesc}>{template.description}</Text>
              <TouchableOpacity
                style={styles.startButton}
                onPress={() => handleStartChallenge(template.id)}
              >
                <Text style={styles.startButtonText}>Bat Dau</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {completedChallenges.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Da Hoan Thanh</Text>
          {completedChallenges.map((challenge) => (
            <ChallengeCard
              key={challenge.id}
              challenge={challenge}
              onPress={handlePressChallenge}
            />
          ))}
        </View>
      )}

      {!activeChallenge && availableTemplates.length === 0 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>
            Ban da hoan thanh tat ca thu thach!
          </Text>
        </View>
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
    content: {
      padding: 16,
      paddingBottom: 40,
    },
    centered: {
      flex: 1,
      backgroundColor: Colors.bg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    header: {
      alignItems: 'center',
      paddingVertical: 20,
    },
    headerTitle: {
      ...Typography.h2,
      color: Colors.textPrimary,
    },
    headerSubtitle: {
      ...Typography.caption,
      color: Colors.textSecondary,
      marginTop: 4,
    },
    section: {
      marginTop: 20,
      gap: 12,
    },
    sectionTitle: {
      ...Typography.h3,
      color: Colors.textPrimary,
      marginBottom: 4,
    },
    taskButton: {
      backgroundColor: Colors.accent,
      borderRadius: 24,
      paddingVertical: 14,
      alignItems: 'center',
    },
    taskButtonText: {
      ...Typography.button,
      color: Colors.textOnAccent,
    },
    templateCard: {
      backgroundColor: Colors.bgCard,
      borderRadius: 16,
      padding: 16,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    templateHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    templateTitle: {
      ...Typography.h3,
      color: Colors.textPrimary,
    },
    durationBadge: {
      backgroundColor: Colors.accentGold + '22',
      borderRadius: 12,
      paddingHorizontal: 10,
      paddingVertical: 4,
    },
    durationText: {
      ...Typography.tiny,
      color: Colors.accentGold,
      fontWeight: '600',
    },
    templateDesc: {
      ...Typography.caption,
      color: Colors.textSecondary,
      marginBottom: 12,
    },
    startButton: {
      backgroundColor: Colors.accent,
      borderRadius: 20,
      paddingVertical: 10,
      alignItems: 'center',
    },
    startButtonText: {
      ...Typography.button,
      color: Colors.textOnAccent,
    },
    emptyState: {
      alignItems: 'center',
      paddingVertical: 60,
    },
    emptyText: {
      ...Typography.body,
      color: Colors.textSecondary,
    },
  });
}
