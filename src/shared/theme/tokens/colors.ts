/**
 * Color palette tokens for TripNow.
 * Inspired by travel: sky blues, sunset ambers, ocean teals.
 */
export const palette = {
  // Brand
  sky100: '#E0F2FE',
  sky200: '#BAE6FD',
  sky400: '#38BDF8',
  sky500: '#0EA5E9',
  sky600: '#0284C7',
  sky700: '#0369A1',

  // Accent / Sunset
  amber100: '#FEF3C7',
  amber300: '#FCD34D',
  amber400: '#FBBF24',
  amber500: '#F59E0B',
  amber600: '#D97706',

  // Success / Nature
  emerald400: '#34D399',
  emerald500: '#10B981',
  emerald600: '#059669',

  // Error / Alert
  red400: '#F87171',
  red500: '#EF4444',
  red600: '#DC2626',

  // Neutral
  white: '#FFFFFF',
  gray50: '#F8FAFC',
  gray100: '#F1F5F9',
  gray200: '#E2E8F0',
  gray300: '#CBD5E1',
  gray400: '#94A3B8',
  gray500: '#64748B',
  gray600: '#475569',
  gray700: '#334155',
  gray800: '#1E293B',
  gray900: '#0F172A',
  black: '#000000',
} as const;

export type Palette = typeof palette;
