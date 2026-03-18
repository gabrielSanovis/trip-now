import { palette } from '../tokens/colors';
import { fontSize, fontWeight } from '../tokens/typography';
import { spacing } from '../tokens/spacing';
import { borderRadius, borderWidth } from '../tokens/borders';
import { shadows } from '../tokens/shadows';
import { Theme } from '../types';

export const lightTheme: Theme = {
  name: 'light',

  colors: {
    // Brand
    primary: palette.sky500,
    primaryLight: palette.sky100,
    primaryDark: palette.sky700,

    // Accent
    accent: palette.amber500,
    accentLight: palette.amber100,

    // Semantic
    success: palette.emerald500,
    error: palette.red500,
    warning: palette.amber400,

    // Background
    background: palette.gray50,
    surface: palette.white,
    surfaceRaised: palette.white,
    overlay: 'rgba(15, 23, 42, 0.5)',

    // Text
    textPrimary: palette.gray900,
    textSecondary: palette.gray500,
    textDisabled: palette.gray300,
    textInverse: palette.white,
    textOnPrimary: palette.white,

    // Border
    border: palette.gray200,
    borderFocus: palette.sky500,

    // Status bar
    statusBar: 'dark',
  },

  typography: {
    fontSize,
    fontWeight,
  },

  spacing,

  borderRadius,
  borderWidth,

  shadows,
};
