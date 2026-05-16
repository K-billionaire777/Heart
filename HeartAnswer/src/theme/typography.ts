import { TextStyle } from 'react-native';

export const Typography = {
  h1: { fontSize: 24, fontWeight: '700' as TextStyle['fontWeight'], lineHeight: 32 },
  h2: { fontSize: 20, fontWeight: '700' as TextStyle['fontWeight'], lineHeight: 28 },
  h3: { fontSize: 18, fontWeight: '600' as TextStyle['fontWeight'], lineHeight: 24 },
  body: { fontSize: 15, fontWeight: '400' as TextStyle['fontWeight'], lineHeight: 21 },
  caption: { fontSize: 12, fontWeight: '400' as TextStyle['fontWeight'], lineHeight: 16 },
  tiny: { fontSize: 10, fontWeight: '400' as TextStyle['fontWeight'], lineHeight: 14 },
  button: { fontSize: 15, fontWeight: '600' as TextStyle['fontWeight'], lineHeight: 21 },
} as const;
