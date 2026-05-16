import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import RootNavigator from './src/navigation/RootNavigator';
import { ThemeProvider, useTheme } from './src/theme';
import { getSettings } from './src/services/storage';
import { setHapticsEnabled } from './src/hooks/useHaptics';
import { setSoundEnabled } from './src/hooks/useAudio';
import {
  requestNotificationPermission,
  scheduleReminder,
} from './src/services/notificationService';

function AppContent() {
  const { mode } = useTheme();

  useEffect(() => {
    getSettings().then(async (settings) => {
      setHapticsEnabled(settings.hapticsEnabled);
      setSoundEnabled(settings.soundEnabled);

      const granted = await requestNotificationPermission();
      if (granted) {
        await scheduleReminder(settings);
      }
    });
  }, []);

  return (
    <>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <RootNavigator />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
