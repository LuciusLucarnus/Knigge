export type Palette = {
  bg: string;
  card: string;
  text: string;
  muted: string;
  accent: string;
  onAccent: string;
  border: string;
  good: string;
  goodBg: string;
  mixed: string;
  mixedBg: string;
  bad: string;
  badBg: string;
  markBg: string;
};

export const light: Palette = {
  bg: '#F5F2EC',
  card: '#FFFEFB',
  text: '#1E1C19',
  muted: '#6B665E',
  accent: '#2B5C50',
  onAccent: '#FFFFFF',
  border: '#E3DDD2',
  good: '#235A49',
  goodBg: '#E3EFE9',
  mixed: '#775810',
  mixedBg: '#F5EBD5',
  bad: '#94382A',
  badBg: '#F6E3DE',
  markBg: '#F1E2BE',
};

export const dark: Palette = {
  bg: '#121416',
  card: '#1C1F23',
  text: '#F1EEE8',
  muted: '#A9A59D',
  accent: '#8CC6B2',
  onAccent: '#0E1F1A',
  border: '#2B3036',
  good: '#9FD9C1',
  goodBg: '#17302A',
  mixed: '#EBC97E',
  mixedBg: '#332B1A',
  bad: '#F1A594',
  badBg: '#35201C',
  markBg: '#4B3F1F',
};

export type ThemePref = 'light' | 'dark' | 'system';
export type ScalePref = 1 | 1.5;
