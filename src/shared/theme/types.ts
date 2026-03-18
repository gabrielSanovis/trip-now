import { FontSize, FontWeight } from './tokens/typography';
import { Spacing } from './tokens/spacing';
import { BorderRadius, BorderWidth } from './tokens/borders';
import { Shadows } from './tokens/shadows';

export interface ThemeColors {
  primary: string;
  primaryLight: string;
  primaryDark: string;
  accent: string;
  accentLight: string;
  success: string;
  error: string;
  warning: string;
  background: string;
  surface: string;
  surfaceRaised: string;
  overlay: string;
  textPrimary: string;
  textSecondary: string;
  textDisabled: string;
  textInverse: string;
  textOnPrimary: string;
  border: string;
  borderFocus: string;
  statusBar: 'light' | 'dark';
}

export interface Theme {
  name: 'light' | 'dark';
  colors: ThemeColors;
  typography: {
    fontSize: FontSize;
    fontWeight: FontWeight;
  };
  spacing: Spacing;
  borderRadius: BorderRadius;
  borderWidth: BorderWidth;
  shadows: Shadows;
}
