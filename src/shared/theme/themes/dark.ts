import { palette } from '../tokens/colors';
import { fontSize, fontWeight } from '../tokens/typography';
import { spacing } from '../tokens/spacing';
import { borderRadius, borderWidth } from '../tokens/borders';
import { shadows } from '../tokens/shadows';
import { Theme } from '../types';

export const darkTheme: Theme = {
  name: 'dark',

  colors: {
    // Brand
    primary: palette.sky400,
    primaryLight: palette.sky700,
    primaryDark: palette.sky200,

    // Accent
    accent: palette.amber400,
    accentLight: palette.amber600,

    // Semantic
    success: palette.emerald400,
    error: palette.red400,
    warning: palette.amber300,

    // Background
    background: palette.gray900,
    surface: palette.gray800,
    surfaceRaised: palette.gray700,
    overlay: 'rgba(0, 0, 0, 0.7)',

    // Text
    textPrimary: palette.gray50,
    textSecondary: palette.gray400,
    textDisabled: palette.gray600,
    textInverse: palette.gray900,
    textOnPrimary: palette.white,

    // Border
    border: palette.gray700,
    borderFocus: palette.sky400,

    // Status bar
    statusBar: 'light',
  },

  typography: {
    fontSize,
    fontWeight,
  },

  spacing,

  borderRadius,
  borderWidth,

  shadows,
} as const;
