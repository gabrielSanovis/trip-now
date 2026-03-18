import React, { useMemo } from 'react';
import {
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useTheme } from '@shared/hooks/use-theme';
import { AppText } from '@shared/ui/typography/text';
import { Theme } from '@shared/theme/types';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  style,
}) => {
  const { theme } = useTheme();
  const isDisabled = disabled || loading;

  // Memoized so style objects are not recreated on every render
  const containerStyle = useMemo<ViewStyle>(
    () => ({
      ...styles.base,
      ...buildSizeStyles(theme)[size],
      ...buildVariantContainerStyles(theme)[variant],
      ...(isDisabled && styles.disabled),
      ...style,
    }),
    [theme, size, variant, isDisabled, style],
  );

  const labelColor = useMemo(
    () => buildVariantLabelColors(theme)[variant],
    [theme, variant],
  );

  return (
    <TouchableOpacity
      style={containerStyle}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={labelColor} size="small" />
      ) : (
        <AppText
          variant="label"
          style={{ color: labelColor, textAlign: 'center' } as TextStyle}
        >
          {label}
        </AppText>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  disabled: {
    opacity: 0.5,
  },
});

function buildSizeStyles(theme: Theme): Record<string, ViewStyle> {
  return {
    sm: {
      paddingVertical: theme.spacing.xs,
      paddingHorizontal: theme.spacing.md,
      minHeight: 36,
    },
    md: {
      paddingVertical: theme.spacing.sm + 4,
      paddingHorizontal: theme.spacing.lg,
      minHeight: 52,
    },
    lg: {
      paddingVertical: theme.spacing.md,
      paddingHorizontal: theme.spacing.xl,
      minHeight: 60,
    },
  };
}

function buildVariantContainerStyles(theme: Theme): Record<string, ViewStyle> {
  return {
    primary: {
      backgroundColor: theme.colors.primary,
      ...theme.shadows.md,
    },
    secondary: {
      backgroundColor: theme.colors.accent,
      ...theme.shadows.md,
    },
    ghost: {
      backgroundColor: 'transparent',
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 2,
      borderColor: theme.colors.primary,
    },
  };
}

function buildVariantLabelColors(theme: Theme): Record<string, string> {
  return {
    primary: theme.colors.textOnPrimary,
    secondary: theme.colors.textOnPrimary,
    ghost: theme.colors.primary,
    outline: theme.colors.primary,
  };
}
