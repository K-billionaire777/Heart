import AsyncStorage from '@react-native-async-storage/async-storage';

const DEV_MODE_KEY = '@heartanswer/dev_mode';
const DEV_DATE_KEY = '@heartanswer/dev_date_override';

export async function getDevMode(): Promise<boolean> {
  const val = await AsyncStorage.getItem(DEV_MODE_KEY);
  return val === 'true';
}

export async function setDevMode(enabled: boolean): Promise<void> {
  await AsyncStorage.setItem(DEV_MODE_KEY, enabled ? 'true' : 'false');
}

export async function getDevDateOverride(): Promise<string | null> {
  return AsyncStorage.getItem(DEV_DATE_KEY);
}

export async function setDevDateOverride(date: string | null): Promise<void> {
  if (date) {
    await AsyncStorage.setItem(DEV_DATE_KEY, date);
  } else {
    await AsyncStorage.removeItem(DEV_DATE_KEY);
  }
}

export async function getEffectiveDate(): Promise<Date> {
  const override = await getDevDateOverride();
  return override ? new Date(override) : new Date();
}
