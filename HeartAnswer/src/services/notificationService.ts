import * as Notifications from 'expo-notifications';
import type { UserSettings } from '../types';

const REMINDER_ID = 'heartanswer-daily-reminder';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function requestNotificationPermission(): Promise<boolean> {
  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === 'granted') return true;

  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

export async function scheduleReminder(settings: UserSettings): Promise<void> {
  if (!settings.remindersEnabled || !settings.reminderTime) {
    await cancelReminder();
    return;
  }

  const [hourStr, minuteStr] = settings.reminderTime.split(':');
  const hour = parseInt(hourStr, 10);
  const minute = parseInt(minuteStr, 10);

  if (isNaN(hour) || isNaN(minute)) return;

  await cancelReminder();

  await Notifications.scheduleNotificationAsync({
    identifier: REMINDER_ID,
    content: {
      title: 'HeartAnswer - Nhac Nho',
      body: 'Hom nay ban da danh thoi gian cho ban than chua? Hay trai bai Tarot va ghi lai nhat ky cua ban!',
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
    },
  });
}

export async function cancelReminder(): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(REMINDER_ID);
}
