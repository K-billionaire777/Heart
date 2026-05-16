export type ColorSet = {
  bg: string;
  bgHeader: string;
  bgCard: string;
  bgInput: string;
  bgBubbleAI: string;
  bgBubbleUser: string;
  accent: string;
  accentPinkBright: string;
  accentPinkDim: string;
  accentGold: string;
  accentSuccess: string;
  accentWarning: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textOnAccent: string;
  tabActive: string;
  tabInactive: string;
  statusBarStyle: 'light' | 'dark';
};

export const DarkColors: ColorSet = {
  bg: '#000000',
  bgHeader: '#111111',
  bgCard: '#1a1a1a',
  bgInput: '#0d0d0d',
  bgBubbleAI: '#1a1a1a',
  bgBubbleUser: '#f9a29b',
  accent: '#f9a29b',
  accentPinkBright: '#fcc0bb',
  accentPinkDim: '#e88a82',
  accentGold: '#d4a745',
  accentSuccess: '#4ecdc4',
  accentWarning: '#ff6b6b',
  border: '#333333',
  textPrimary: '#ffffff',
  textSecondary: '#888888',
  textMuted: '#cccccc',
  textOnAccent: '#000000',
  tabActive: '#f9a29b',
  tabInactive: '#888888',
  statusBarStyle: 'light',
};

export const LightColors: ColorSet = {
  bg: '#ffffff',
  bgHeader: '#f5f5f5',
  bgCard: '#fafafa',
  bgInput: '#f0f0f0',
  bgBubbleAI: '#f0f0f0',
  bgBubbleUser: '#f9a29b',
  accent: '#e88a82',
  accentPinkBright: '#fcc0bb',
  accentPinkDim: '#d4706a',
  accentGold: '#b8902a',
  accentSuccess: '#3dbdb5',
  accentWarning: '#e55b5b',
  border: '#e0e0e0',
  textPrimary: '#111111',
  textSecondary: '#888888',
  textMuted: '#555555',
  textOnAccent: '#ffffff',
  tabActive: '#e88a82',
  tabInactive: '#aaaaaa',
  statusBarStyle: 'dark',
};

// Mutable singleton - updated by ThemeProvider
let _current: ColorSet = DarkColors;

export const Colors = new Proxy({} as ColorSet, {
  get(_target, prop: keyof ColorSet) {
    return _current[prop];
  },
});

export function setThemeColors(mode: 'dark' | 'light') {
  _current = mode === 'dark' ? DarkColors : LightColors;
}

export function getThemeMode(): 'dark' | 'light' {
  return _current === DarkColors ? 'dark' : 'light';
}
