import * as Haptics from 'expo-haptics';
import { useCallback } from 'react';

// No settings check for now — we'll read from storage if needed,
// but avoiding async reads on every press. Settings toggle controls
// whether these actually fire; we read once on screen mount.

let _enabled = true;

export function setHapticsEnabled(enabled: boolean) {
  _enabled = enabled;
}

export function useHaptics() {
  const trigger = useCallback(
    async (style: Haptics.ImpactFeedbackStyle) => {
      if (!_enabled) return;
      try {
        await Haptics.impactAsync(style);
      } catch {
        // Haptics not available on this device
      }
    },
    []
  );

  const notify = useCallback(
    async (type: Haptics.NotificationFeedbackType) => {
      if (!_enabled) return;
      try {
        await Haptics.notificationAsync(type);
      } catch {
        // Haptics not available
      }
    },
    []
  );

  return {
    cardShuffle: () => trigger(Haptics.ImpactFeedbackStyle.Light),
    cardDrawn: () => trigger(Haptics.ImpactFeedbackStyle.Medium),
    cardReveal: () => trigger(Haptics.ImpactFeedbackStyle.Medium),
    readingResult: () => trigger(Haptics.ImpactFeedbackStyle.Heavy),
    taskComplete: () =>
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
    challengeComplete: async () => {
      await Haptics.notificationAsync(
        Haptics.NotificationFeedbackType.Success
      );
      setTimeout(
        () => trigger(Haptics.ImpactFeedbackStyle.Heavy),
        300
      );
    },
  };
}
