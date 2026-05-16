import React, { useState, useMemo } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Typography, useTheme } from '../theme';

type Props = {
  isDevMode: boolean;
  dateOverride: string | null;
  onToggleDevMode: () => void;
  onOverrideDate: (date: string | null) => void;
  onAdvanceDays: (n: number) => void;
  onCompleteToday: () => void;
  onAddFakeReading: (deckId: string) => void;
};

export default function DevPanel({
  isDevMode,
  dateOverride,
  onToggleDevMode,
  onOverrideDate,
  onAdvanceDays,
  onCompleteToday,
  onAddFakeReading,
}: Props) {
  const [dateInput, setDateInput] = useState(dateOverride ?? '');
  const [fastForwardDays, setFastForwardDays] = useState('1');
  const { mode } = useTheme();

  const styles = useMemo(() => createStyles(mode), [mode]);

  return (
    <View style={styles.container}>
      <View style={styles.switchRow}>
        <Text style={styles.title}>Developer Mode</Text>
        <TouchableOpacity
          style={[styles.toggleBtn, isDevMode && styles.toggleBtnActive]}
          onPress={onToggleDevMode}
        >
          <Text style={[styles.toggleText, isDevMode && styles.toggleTextActive]}>
            {isDevMode ? 'ON' : 'OFF'}
          </Text>
        </TouchableOpacity>
      </View>

      {isDevMode && (
        <View style={styles.panel}>
          {/* Date override */}
          <Text style={styles.label}>Current date: {dateOverride || 'Real time'}</Text>
          <View style={styles.row}>
            <TextInput
              style={styles.input}
              value={dateInput}
              onChangeText={setDateInput}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={Colors.textSecondary}
            />
            <TouchableOpacity
              style={styles.smallBtn}
              onPress={() => onOverrideDate(dateInput || null)}
            >
              <Text style={styles.smallBtnText}>Set</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.smallBtnOutline}
              onPress={() => {
                onOverrideDate(null);
                setDateInput('');
              }}
            >
              <Text style={styles.smallBtnOutlineText}>Reset</Text>
            </TouchableOpacity>
          </View>

          {/* Fast forward */}
          <Text style={styles.label}>Fast-forward</Text>
          <View style={styles.row}>
            <TextInput
              style={styles.smallInput}
              value={fastForwardDays}
              onChangeText={setFastForwardDays}
              keyboardType="numeric"
              placeholderTextColor={Colors.textSecondary}
            />
            <Text style={styles.label}>days</Text>
            <TouchableOpacity
              style={styles.smallBtn}
              onPress={() => onAdvanceDays(parseInt(fastForwardDays, 10) || 1)}
            >
              <Text style={styles.smallBtnText}>Go</Text>
            </TouchableOpacity>
          </View>

          {/* Quick actions */}
          <Text style={styles.label}>Quick actions</Text>
          <View style={styles.actionCol}>
            <TouchableOpacity style={styles.actionBtn} onPress={onCompleteToday}>
              <Text style={styles.actionBtnText}>Complete today's challenge</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, styles.actionBtnAlt]}
              onPress={() => onAddFakeReading('full')}
            >
              <Text style={styles.actionBtnText}>Add fake tarot reading (3 cards)</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

function createStyles(_mode: 'dark' | 'light') {
  return StyleSheet.create({
    container: {
      backgroundColor: Colors.bgCard,
      borderRadius: 16,
      padding: 16,
      borderWidth: 1,
      borderColor: Colors.border,
      gap: 12,
    },
    switchRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    title: {
      ...Typography.h3,
      color: Colors.textPrimary,
    },
    toggleBtn: {
      backgroundColor: Colors.bgInput,
      paddingHorizontal: 16,
      paddingVertical: 6,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    toggleBtnActive: {
      backgroundColor: Colors.accent,
      borderColor: Colors.accent,
    },
    toggleText: {
      ...Typography.caption,
      color: Colors.textSecondary,
      fontWeight: '700',
    },
    toggleTextActive: {
      color: Colors.textOnAccent,
    },
    panel: {
      gap: 10,
      borderTopWidth: 1,
      borderTopColor: Colors.border,
      paddingTop: 12,
    },
    label: {
      ...Typography.caption,
      color: Colors.textSecondary,
      fontWeight: '600',
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    input: {
      flex: 1,
      backgroundColor: Colors.bgInput,
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 6,
      color: Colors.textPrimary,
      ...Typography.caption,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    smallInput: {
      width: 60,
      backgroundColor: Colors.bgInput,
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 6,
      color: Colors.textPrimary,
      textAlign: 'center',
      ...Typography.caption,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    smallBtn: {
      backgroundColor: Colors.accent,
      borderRadius: 8,
      paddingHorizontal: 14,
      paddingVertical: 6,
    },
    smallBtnText: {
      ...Typography.caption,
      color: Colors.textOnAccent,
      fontWeight: '700',
    },
    smallBtnOutline: {
      borderRadius: 8,
      paddingHorizontal: 14,
      paddingVertical: 6,
      borderWidth: 1,
      borderColor: Colors.accent,
    },
    smallBtnOutlineText: {
      ...Typography.caption,
      color: Colors.accent,
    },
    actionCol: {
      gap: 6,
    },
    actionBtn: {
      backgroundColor: Colors.accent,
      borderRadius: 10,
      paddingVertical: 10,
      paddingHorizontal: 14,
      alignItems: 'center',
    },
    actionBtnAlt: {
      backgroundColor: Colors.accentGold,
    },
    actionBtnText: {
      ...Typography.caption,
      color: Colors.textOnAccent,
      fontWeight: '600',
    },
  });
}
