import React, { useCallback, useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Colors, Typography, useTheme } from '../theme';
import {
  getUserStats,
  getSettings,
  updateSettings,
  getDayEntries,
  getReadings,
  clearAllData,
} from '../services/storage';
import { calculateStreak } from '../services/streakService';
import { setHapticsEnabled } from '../hooks/useHaptics';
import { setSoundEnabled } from '../hooks/useAudio';
import { useDevMode } from '../hooks/useDevMode';
import DevPanel from '../components/DevPanel';
import { scheduleReminder } from '../services/notificationService';
import type { UserSettings } from '../types';

export default function ProfileScreen() {
  const { mode, toggleMode } = useTheme();
  const [stats, setStats] = useState({
    totalReadings: 0,
    totalChallengesCompleted: 0,
    currentStreak: 0,
    longestStreak: 0,
  });
  const [settings, setSettingsState] = useState<UserSettings>({
    hapticsEnabled: true,
    soundEnabled: true,
    remindersEnabled: false,
    reminderTime: '08:00',
  });
  const [loading, setLoading] = useState(true);
  const [showDevPanel, setShowDevPanel] = useState(false);

  const dev = useDevMode();

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    const [s, sett, entries, readings] = await Promise.all([
      getUserStats(),
      getSettings(),
      getDayEntries(),
      getReadings(),
    ]);
    const streak = calculateStreak(entries);
    setStats({
      totalReadings: readings.length,
      totalChallengesCompleted: s.totalChallengesCompleted,
      currentStreak: streak.current,
      longestStreak: Math.max(streak.longest, s.longestStreak),
    });
    setSettingsState(sett);
    setLoading(false);
  };

  const toggleSetting = async (key: keyof UserSettings) => {
    const updated = { ...settings, [key]: !settings[key] };
    setSettingsState(updated);
    await updateSettings({ [key]: updated[key] });
    if (key === 'hapticsEnabled') setHapticsEnabled(updated[key]);
    if (key === 'soundEnabled') setSoundEnabled(updated[key]);
    if (key === 'remindersEnabled') {
      await scheduleReminder(updated);
    }
  };

  const changeReminderTime = async (minutes: number) => {
    const [h, m] = settings.reminderTime.split(':').map(Number);
    let total = h * 60 + m + minutes;
    if (total < 0) total += 24 * 60;
    if (total >= 24 * 60) total -= 24 * 60;
    const newH = Math.floor(total / 60);
    const newM = total % 60;
    const time = `${String(newH).padStart(2, '0')}:${String(newM).padStart(2, '0')}`;
    const updated = { ...settings, reminderTime: time };
    setSettingsState(updated);
    await updateSettings({ reminderTime: time });
    await scheduleReminder(updated);
  };

  const handleClearData = () => {
    Alert.alert(
      'Xoa Du Lieu',
      'Tat ca du lieu bao gom lich su tarot, nhat ky, va tien do thu thach se bi xoa. Hanh dong nay khong the hoan tac.',
      [
        { text: 'Huy', style: 'cancel' },
        {
          text: 'Xoa',
          style: 'destructive',
          onPress: async () => {
            await clearAllData();
            loadData();
          },
        },
      ]
    );
  };

  const handleAvatarLongPress = () => {
    setShowDevPanel(!showDevPanel);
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
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onLongPress={handleAvatarLongPress} delayLongPress={2000}>
          <View style={[styles.avatar, showDevPanel && styles.avatarDev]}>
            <Text style={styles.avatarText}>HA</Text>
          </View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ho So</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsGrid}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{stats.totalReadings}</Text>
          <Text style={styles.statLabel}>Lan trai bai</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: Colors.accentSuccess }]}>
            {stats.totalChallengesCompleted}
          </Text>
          <Text style={styles.statLabel}>Thu thach</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: Colors.accentGold }]}>
            {stats.currentStreak}
          </Text>
          <Text style={styles.statLabel}>Chuoi ngay</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{stats.longestStreak}</Text>
          <Text style={styles.statLabel}>Ky luc</Text>
        </View>
      </View>

      {/* Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Cai Dat</Text>
        <View style={styles.settingsCard}>
          {/* Theme toggle */}
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>
                {mode === 'dark' ? 'Che Do Toi' : 'Che Do Sang'}
              </Text>
              <Text style={styles.settingDesc}>
                {mode === 'dark' ? 'Nen den thuan' : 'Nen trang thuan'}
              </Text>
            </View>
            <Switch
              value={mode === 'light'}
              onValueChange={toggleMode}
              trackColor={{
                false: Colors.border,
                true: Colors.accent + '66',
              }}
              thumbColor={Colors.accent}
            />
          </View>
          <View style={styles.settingDivider} />
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Rung</Text>
              <Text style={styles.settingDesc}>
                Rung nhe khi boc bai va hoan thanh nhiem vu
              </Text>
            </View>
            <Switch
              value={settings.hapticsEnabled}
              onValueChange={() => toggleSetting('hapticsEnabled')}
              trackColor={{
                false: Colors.border,
                true: Colors.accent + '66',
              }}
              thumbColor={
                settings.hapticsEnabled ? Colors.accent : Colors.textSecondary
              }
            />
          </View>
          <View style={styles.settingDivider} />
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Am Thanh</Text>
              <Text style={styles.settingDesc}>
                Phat am thanh khi xao bai va chuc mung
              </Text>
            </View>
            <Switch
              value={settings.soundEnabled}
              onValueChange={() => toggleSetting('soundEnabled')}
              trackColor={{
                false: Colors.border,
                true: Colors.accent + '66',
              }}
              thumbColor={
                settings.soundEnabled ? Colors.accent : Colors.textSecondary
              }
            />
          </View>
          <View style={styles.settingDivider} />
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Nhac Nho</Text>
              <Text style={styles.settingDesc}>
                Nhan thong bao nhac nho hang ngay
              </Text>
            </View>
            <Switch
              value={settings.remindersEnabled}
              onValueChange={() => toggleSetting('remindersEnabled')}
              trackColor={{
                false: Colors.border,
                true: Colors.accent + '66',
              }}
              thumbColor={
                settings.remindersEnabled ? Colors.accent : Colors.textSecondary
              }
            />
          </View>

          {settings.remindersEnabled && (
            <>
              <View style={styles.settingDivider} />
              <View style={styles.settingRow}>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Gio Nhac Nho</Text>
                </View>
                <View style={styles.timePicker}>
                  <TouchableOpacity
                    style={styles.timeBtn}
                    onPress={() => changeReminderTime(-60)}
                  >
                    <Text style={styles.timeBtnText}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.timeValue}>{settings.reminderTime.split(':')[0]}</Text>
                  <TouchableOpacity
                    style={styles.timeBtn}
                    onPress={() => changeReminderTime(60)}
                  >
                    <Text style={styles.timeBtnText}>+</Text>
                  </TouchableOpacity>
                  <Text style={styles.timeColon}>:</Text>
                  <TouchableOpacity
                    style={styles.timeBtn}
                    onPress={() => changeReminderTime(-1)}
                  >
                    <Text style={styles.timeBtnText}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.timeValue}>{settings.reminderTime.split(':')[1]}</Text>
                  <TouchableOpacity
                    style={styles.timeBtn}
                    onPress={() => changeReminderTime(1)}
                  >
                    <Text style={styles.timeBtnText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </>
          )}
        </View>
      </View>

      {/* Developer Panel */}
      {showDevPanel && (
        <View style={styles.section}>
          <DevPanel
            isDevMode={dev.isDevMode}
            dateOverride={dev.dateOverride}
            onToggleDevMode={dev.toggleDevMode}
            onOverrideDate={dev.overrideDate}
            onAdvanceDays={dev.advanceDays}
            onCompleteToday={dev.completeTodayChallenge}
            onAddFakeReading={dev.addFakeReading}
          />
        </View>
      )}

      {/* Clear data */}
      <TouchableOpacity
        style={styles.clearButton}
        onPress={handleClearData}
        activeOpacity={0.7}
      >
        <Text style={styles.clearButtonText}>Xoa Tat Ca Du Lieu</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function createStyles(mode: 'dark' | 'light') {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.bg,
    },
    content: {
      padding: 16,
      gap: 20,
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
      paddingTop: 20,
    },
    avatar: {
      width: 72,
      height: 72,
      borderRadius: 36,
      backgroundColor: Colors.bgCard,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 2,
      borderColor: Colors.accent,
      marginBottom: 12,
    },
    avatarDev: {
      borderColor: Colors.accentGold,
    },
    avatarText: {
      fontSize: 22,
      fontWeight: '800',
      color: Colors.accent,
    },
    headerTitle: {
      ...Typography.h2,
      color: Colors.textPrimary,
    },
    statsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 10,
    },
    statItem: {
      flex: 1,
      minWidth: '45%',
      backgroundColor: Colors.bgCard,
      borderRadius: 16,
      padding: 20,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: Colors.border,
    },
    statValue: {
      ...Typography.h1,
      color: Colors.accent,
    },
    statLabel: {
      ...Typography.caption,
      color: Colors.textSecondary,
      marginTop: 4,
      textAlign: 'center',
    },
    section: {
      gap: 8,
    },
    sectionTitle: {
      ...Typography.h3,
      color: Colors.textPrimary,
      marginBottom: 4,
    },
    settingsCard: {
      backgroundColor: Colors.bgCard,
      borderRadius: 16,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: Colors.border,
    },
    settingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 16,
    },
    settingInfo: {
      flex: 1,
      marginRight: 16,
    },
    settingLabel: {
      ...Typography.body,
      color: Colors.textPrimary,
      fontWeight: '600',
    },
    settingDesc: {
      ...Typography.tiny,
      color: Colors.textSecondary,
      marginTop: 2,
    },
    settingDivider: {
      height: 1,
      backgroundColor: Colors.border,
      marginLeft: 16,
    },
    timePicker: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 2,
    },
    timeBtn: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: Colors.bgInput,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: Colors.border,
    },
    timeBtnText: {
      fontSize: 14,
      color: Colors.accent,
      fontWeight: '600',
      lineHeight: 14,
    },
    timeValue: {
      ...Typography.body,
      color: Colors.textPrimary,
      fontWeight: '700',
      minWidth: 28,
      textAlign: 'center',
      fontSize: 16,
    },
    timeColon: {
      ...Typography.body,
      color: Colors.textSecondary,
      fontWeight: '600',
      marginHorizontal: 1,
    },
    clearButton: {
      alignItems: 'center',
      paddingVertical: 16,
      marginTop: 8,
    },
    clearButtonText: {
      ...Typography.caption,
      color: Colors.accentWarning,
    },
  });
}
