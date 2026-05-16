import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, useTheme } from '../theme';

type Props = {
  current: number;
  total: number;
  showLabel?: boolean;
};

export default function ProgressBar({ current, total, showLabel = true }: Props) {
  const { mode } = useTheme();
  const percentage = Math.min(current / total, 1);

  const styles = useMemo(() => createStyles(mode), [mode]);

  return (
    <View style={styles.container}>
      <View style={styles.track}>
        <View style={[styles.fill, { flex: percentage }]} />
        <View style={[styles.empty, { flex: 1 - percentage }]} />
      </View>
      {showLabel && (
        <Text style={styles.label}>
          {current}/{total} ngày
        </Text>
      )}
    </View>
  );
}

function createStyles(_mode: 'dark' | 'light') {
  return StyleSheet.create({
    container: {
      marginTop: 12,
    },
    track: {
      flexDirection: 'row',
      height: 6,
      borderRadius: 3,
      overflow: 'hidden',
    },
    fill: {
      backgroundColor: Colors.accentSuccess,
    },
    empty: {
      backgroundColor: Colors.border,
    },
    label: {
      ...Typography.tiny,
      color: Colors.textSecondary,
      textAlign: 'right',
      marginTop: 4,
    },
  });
}
