import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, useTheme } from '../theme';

const ICONS: Record<string, string> = {
  Chat: '◌',
  NK: '□',
  TT: '◇',
  HS: '○',
};

type Props = {
  label: string;
  focused: boolean;
};

export default function TabIcon({ label, focused }: Props) {
  const { mode } = useTheme();
  const icon = ICONS[label] ?? label.slice(0, 3).toUpperCase();
  const styles = useMemo(() => createStyles(mode), [mode]);

  return (
    <View style={[styles.pill, focused && styles.pillActive]}>
      <Text style={[styles.text, focused && styles.textActive]}>{icon}</Text>
    </View>
  );
}

function createStyles(_mode: 'dark' | 'light') {
  return StyleSheet.create({
    pill: {
      width: 32,
      height: 32,
      borderRadius: 16,
      borderWidth: 1.5,
      borderColor: Colors.tabInactive,
      alignItems: 'center',
      justifyContent: 'center',
    },
    pillActive: {
      borderColor: Colors.tabActive,
      backgroundColor: Colors.tabActive + '22',
    },
    text: {
      fontSize: 15,
      color: Colors.tabInactive,
      textAlign: 'center',
    },
    textActive: {
      color: Colors.tabActive,
    },
  });
}
