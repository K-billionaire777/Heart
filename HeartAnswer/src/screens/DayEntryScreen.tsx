import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Colors, Typography, useTheme } from '../theme';
import {
  saveDayEntry,
  saveChallenge,
  getChallenges,
  getDayEntries,
  updateUserStats,
  getUserStats,
} from '../services/storage';
import { updateChallengeProgress } from '../services/challengeService';
import { calculateStreak } from '../services/streakService';
import { useHaptics } from '../hooks/useHaptics';
import { useAudio } from '../hooks/useAudio';
import Fireworks from '../components/Fireworks';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { ChallengeStackParamList } from '../navigation/RootNavigator';
import type { DayEntry } from '../types';

type Props = NativeStackScreenProps<ChallengeStackParamList, 'DayEntry'>;

export default function DayEntryScreen({ route, navigation }: Props) {
  const { mode } = useTheme();
  const haptics = useHaptics();
  const audio = useAudio();
  const { challengeId, dayNumber, taskDescription } = route.params;
  const [notes, setNotes] = useState<string[]>(['']);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);
  const [existingEntry, setExistingEntry] = useState<DayEntry | null>(null);

  useEffect(() => {
    loadExistingEntry();
  }, []);

  const loadExistingEntry = async () => {
    const entries = await getDayEntries();
    const found = entries.find(
      (e) => e.challengeId === challengeId && e.dayNumber === dayNumber
    );
    if (found) {
      setExistingEntry(found);
      if (found.reflection) {
        setNotes(found.reflection.split('\n'));
      }
      if (found.photoUri) {
        setPhotoUri(found.photoUri);
      }
    }
  };

  const handlePickPhoto = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Quyen bi tu choi', 'Can cap quyen truy cap anh de chup/luu anh minh chung.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
    });
    if (!result.canceled && result.assets.length > 0) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const handleTakePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Quyen bi tu choi', 'Can cap quyen chup anh de luu anh minh chung.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.8,
    });
    if (!result.canceled && result.assets.length > 0) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const updateNote = (index: number, value: string) => {
    const next = [...notes];
    next[index] = value;
    setNotes(next);
  };

  const addNote = () => {
    setNotes([...notes, '']);
  };

  const removeNote = (index: number) => {
    if (notes.length <= 1) return;
    setNotes(notes.filter((_, i) => i !== index));
  };

  const buildEntry = (completed: boolean): DayEntry => {
    const reflection = notes.map((n) => n.trim()).filter(Boolean).join('\n');
    return {
      id: `${challengeId}_day_${dayNumber}`,
      challengeId,
      dayNumber,
      date: existingEntry ? existingEntry.date : new Date().toISOString(),
      taskDescription,
      reflection: reflection || undefined,
      photoUri: photoUri ?? undefined,
      completed,
      timestamp: Date.now(),
    };
  };

  const handleContinue = async () => {
    const reflection = notes.map((n) => n.trim()).filter(Boolean).join('\n');
    if (!reflection && !photoUri) {
      Alert.alert('Chua co noi dung', 'Hay viet it nhat mot dong hoac chup anh truoc khi luu.');
      return;
    }

    setSaving(true);
    const entry = buildEntry(false);
    await saveDayEntry(entry);
    setSaving(false);
    Alert.alert('Da luu!', 'Nhat ky da duoc luu. Ban co the tiep tuc hoan thanh sau.');
  };

  const handleComplete = async () => {
    const reflection = notes.map((n) => n.trim()).filter(Boolean).join('\n');
    if (!reflection && !photoUri) {
      Alert.alert('Chua hoan thanh', 'Hay viet it nhat mot dong nhat ky hoac chup anh minh chung.');
      return;
    }

    setSaving(true);

    const entry = buildEntry(true);
    await saveDayEntry(entry);

    const challenges = await getChallenges();
    const challenge = challenges.find((c) => c.id === challengeId);
    if (challenge) {
      const updated = updateChallengeProgress(challenge, entry);
      await saveChallenge(updated);
    }

    const entries = await getDayEntries();
    const { current, longest } = calculateStreak(entries);
    const stats = await getUserStats();
    await updateUserStats({
      currentStreak: current,
      longestStreak: Math.max(longest, stats.longestStreak),
      lastActiveDate: new Date().toISOString(),
    });

    await haptics.taskComplete();
    audio.playCelebrate();
    setSaving(false);
    setShowFireworks(true);
  };

  const handleFireworksFinish = () => {
    setShowFireworks(false);
    navigation.goBack();
  };

  const isDraft = existingEntry && !existingEntry.completed;

  const styles = useMemo(() => createStyles(), [mode]);

  return (
    <>
      <Fireworks visible={showFireworks} onFinish={handleFireworksFinish} />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
      <View style={styles.dayHeader}>
        <Text style={styles.dayLabel}>Ngay {dayNumber}</Text>
        {isDraft && (
          <Text style={styles.draftBadge}>Ban nhap</Text>
        )}
        <Text style={styles.taskTitle}>Nhiem Vu Hom Nay</Text>
      </View>

      <View style={styles.taskCard}>
        <Text style={styles.taskDescription}>{taskDescription}</Text>
      </View>

      {/* Note lines */}
      <View style={styles.notesSection}>
        {notes.map((note, i) => (
          <View key={i} style={styles.noteRow}>
            <View style={styles.noteDash} />
            <TextInput
              style={styles.noteInput}
              value={note}
              onChangeText={(v) => updateNote(i, v)}
              placeholder="Ghi dong nho..."
              placeholderTextColor={Colors.textSecondary}
              maxLength={120}
            />
            {notes.length > 1 && (
              <TouchableOpacity onPress={() => removeNote(i)} style={styles.noteRemove}>
                <Text style={styles.noteRemoveText}>-</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
        <TouchableOpacity onPress={addNote} style={styles.addNoteBtn}>
          <Text style={styles.addNoteText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Photo */}
      <View style={styles.photoSection}>
        {photoUri ? (
          <View style={styles.photoPreview}>
            <Image source={{ uri: photoUri }} style={styles.photo} />
            <TouchableOpacity
              style={styles.removePhoto}
              onPress={() => setPhotoUri(null)}
            >
              <Text style={styles.removePhotoText}>X</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.photoIcons}>
            <TouchableOpacity style={styles.photoBtn} onPress={handlePickPhoto}>
              <Text style={styles.photoBtnIcon}>🖼</Text>
              <Text style={styles.photoBtnLabel}>Thu vien</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.photoBtn} onPress={handleTakePhoto}>
              <Text style={styles.photoBtnIcon}>📷</Text>
              <Text style={styles.photoBtnLabel}>Chup anh</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Action buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.continueButton, saving && styles.buttonDisabled]}
          onPress={handleContinue}
          disabled={saving}
          activeOpacity={0.8}
        >
          <Text style={styles.continueButtonText}>
            Tiep Tuc
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.completeButton, saving && styles.buttonDisabled]}
          onPress={handleComplete}
          disabled={saving}
          activeOpacity={0.8}
        >
          <Text style={styles.completeButtonText}>
            {saving ? 'Dang luu...' : 'Hoan Thanh'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
    </>
  );
}

function createStyles() {
  return StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  dayHeader: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  dayLabel: {
    fontSize: 26,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  draftBadge: {
    fontSize: 12,
    color: Colors.accentGold,
    backgroundColor: Colors.accentGold + '22',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 4,
    overflow: 'hidden',
  },
  taskTitle: {
    fontSize: 13,
    fontWeight: '400',
    color: Colors.textSecondary,
    marginTop: 4,
  },
  taskCard: {
    backgroundColor: Colors.bgCard,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.accent,
    marginBottom: 24,
  },
  taskDescription: {
    ...Typography.body,
    color: Colors.textPrimary,
    textAlign: 'center',
    lineHeight: 24,
  },
  // Note lines
  notesSection: {
    marginBottom: 24,
    gap: 8,
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  noteDash: {
    width: 10,
    height: 1.5,
    backgroundColor: Colors.textSecondary,
    borderRadius: 1,
  },
  noteInput: {
    flex: 1,
    backgroundColor: Colors.bgInput,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    color: Colors.textPrimary,
    ...Typography.caption,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  noteRemove: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.bgCard,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  noteRemoveText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 14,
  },
  addNoteBtn: {
    alignSelf: 'flex-start',
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 18,
  },
  addNoteText: {
    fontSize: 16,
    color: Colors.accent,
    lineHeight: 16,
    fontWeight: '300',
  },
  // Photo
  photoSection: {
    marginBottom: 24,
  },
  photoIcons: {
    flexDirection: 'row',
    gap: 12,
  },
  photoBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.bgCard,
    borderRadius: 16,
    paddingVertical: 24,
    borderWidth: 1,
    borderColor: Colors.border,
    borderStyle: 'dashed',
    gap: 8,
  },
  photoBtnIcon: {
    fontSize: 32,
  },
  photoBtnLabel: {
    ...Typography.tiny,
    color: Colors.textSecondary,
  },
  photoPreview: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  removePhoto: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  removePhotoText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  // Buttons
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  continueButton: {
    flex: 1,
    backgroundColor: Colors.bgCard,
    borderRadius: 24,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.accent,
  },
  continueButtonText: {
    ...Typography.button,
    color: Colors.accent,
  },
  completeButton: {
    flex: 1,
    backgroundColor: Colors.accent,
    borderRadius: 24,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  completeButtonText: {
    ...Typography.button,
    color: Colors.textOnAccent,
  },
});
}