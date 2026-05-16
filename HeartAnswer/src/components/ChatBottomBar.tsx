import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Colors, Typography, useTheme } from '../theme';

type Props = {
  cardCount: number;
  onCardCountChange: (count: number) => void;
  input: string;
  onInputChange: (text: string) => void;
  onSend: () => void;
  disabled: boolean;
};

const COUNTS = [1, 3, 5, 10];

export default function ChatBottomBar({
  cardCount,
  onCardCountChange,
  input,
  onInputChange,
  onSend,
  disabled,
}: Props) {
  const [showCountMenu, setShowCountMenu] = useState(false);
  const { mode } = useTheme();

  const countLabel = `${cardCount} la`;

  const styles = useMemo(() => createStyles(mode), [mode]);

  return (
    <View style={styles.container}>
      {/* Count chip */}
      <View style={styles.chipsRow}>
        <TouchableOpacity
          style={styles.chip}
          onPress={() => setShowCountMenu(!showCountMenu)}
        >
          <Text style={styles.chipText}>{countLabel}</Text>
          <Text style={styles.chipArrow}>{showCountMenu ? '^' : 'v'}</Text>
        </TouchableOpacity>
      </View>

      {/* Count menu */}
      {showCountMenu && (
        <View style={styles.menu}>
          {COUNTS.map((n) => (
            <TouchableOpacity
              key={n}
              style={[styles.menuItem, cardCount === n && styles.menuItemActive]}
              onPress={() => {
                onCardCountChange(n);
                setShowCountMenu(false);
              }}
            >
              <Text
                style={[
                  styles.menuItemText,
                  cardCount === n && styles.menuItemTextActive,
                ]}
              >
                {n} la
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Input row */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={onInputChange}
          placeholder="Nhap cau hoi..."
          placeholderTextColor={Colors.textSecondary}
          multiline
          maxLength={300}
        />
        <TouchableOpacity
          style={[styles.sendButton, disabled && styles.sendButtonDisabled]}
          onPress={onSend}
          disabled={disabled}
          activeOpacity={0.7}
        >
          <Text style={styles.sendButtonText}>&gt;</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function createStyles(_mode: 'dark' | 'light') {
  return StyleSheet.create({
    container: {
      borderTopWidth: 1,
      borderTopColor: Colors.bgCard,
      paddingTop: 8,
      paddingHorizontal: 12,
      paddingBottom: 6,
      backgroundColor: Colors.bg,
    },
    chipsRow: {
      flexDirection: 'row',
      gap: 8,
      marginBottom: 8,
    },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      backgroundColor: Colors.bgCard,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    chipText: {
      ...Typography.caption,
      color: Colors.textPrimary,
    },
    chipArrow: {
      fontSize: 8,
      color: Colors.textSecondary,
    },
    menu: {
      position: 'absolute',
      bottom: 60,
      left: 12,
      backgroundColor: Colors.bgCard,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: Colors.accent,
      paddingVertical: 4,
      zIndex: 100,
      minWidth: 100,
    },
    menuItem: {
      paddingHorizontal: 14,
      paddingVertical: 8,
    },
    menuItemActive: {
      backgroundColor: Colors.accent + '33',
    },
    menuItemText: {
      ...Typography.caption,
      color: Colors.textPrimary,
    },
    menuItemTextActive: {
      color: Colors.accent,
      fontWeight: '700',
    },
    inputRow: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: 8,
    },
    input: {
      flex: 1,
      backgroundColor: Colors.bgCard,
      borderRadius: 20,
      paddingHorizontal: 16,
      paddingVertical: 10,
      color: Colors.textPrimary,
      ...Typography.body,
      maxHeight: 100,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    sendButton: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: Colors.accent,
      alignItems: 'center',
      justifyContent: 'center',
    },
    sendButtonDisabled: {
      backgroundColor: Colors.border,
    },
    sendButtonText: {
      ...Typography.button,
      color: Colors.textOnAccent,
      fontSize: 13,
    },
  });
}
