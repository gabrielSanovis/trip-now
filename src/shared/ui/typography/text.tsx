import React, { useMemo } from 'react';
import { Text, TextStyle, StyleSheet, StyleProp } from 'react-native';
import { useTheme } from '@shared/hooks/use-theme';
import { Theme } from '@shared/theme/types';

type TextVariant = 'h1' | 'h2' | 'h3' | 'body' | 'bodySmall' | 'label' | 'caption';

interface AppTextProps {
  children: React.ReactNode;
  variant?: TextVariant;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
}

export const AppText: React.FC<AppTextProps> = ({
  children,
  variant = 'body',
  style,
  numberOfLines,
}) => {
  const { theme } = useTheme();

  // Memoized so StyleSheet.create is not called on every render
  const variantStyles = useMemo(() => buildVariantStyles(theme), [theme]);

  return (
    <Text style={[variantStyles[variant], style]} numberOfLines={numberOfLines}>
      {children}
    </Text>
  );
};

function buildVariantStyles(theme: Theme) {
  return StyleSheet.create({
    h1: {
      fontSize: theme.typography.fontSize['4xl'],
      fontWeight: theme.typography.fontWeight.bold as TextStyle['fontWeight'],
      color: theme.colors.textPrimary,
      lineHeight: theme.typography.fontSize['4xl'] * 1.25,
    },
    h2: {
      fontSize: theme.typography.fontSize['3xl'],
      fontWeight: theme.typography.fontWeight.bold as TextStyle['fontWeight'],
      color: theme.colors.textPrimary,
      lineHeight: theme.typography.fontSize['3xl'] * 1.25,
    },
    h3: {
      fontSize: theme.typography.fontSize['2xl'],
      fontWeight: theme.typography.fontWeight.semiBold as TextStyle['fontWeight'],
      color: theme.colors.textPrimary,
      lineHeight: theme.typography.fontSize['2xl'] * 1.3,
    },
    body: {
      fontSize: theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.regular as TextStyle['fontWeight'],
      color: theme.colors.textPrimary,
      lineHeight: theme.typography.fontSize.md * 1.5,
    },
    bodySmall: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: theme.typography.fontWeight.regular as TextStyle['fontWeight'],
      color: theme.colors.textSecondary,
      lineHeight: theme.typography.fontSize.sm * 1.5,
    },
    label: {
      fontSize: theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.semiBold as TextStyle['fontWeight'],
      color: theme.colors.textPrimary,
    },
    caption: {
      fontSize: theme.typography.fontSize.xs,
      fontWeight: theme.typography.fontWeight.regular as TextStyle['fontWeight'],
      color: theme.colors.textSecondary,
    },
  });
}
