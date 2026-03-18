import React from 'react';
import { View, ActivityIndicator, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '@shared/hooks/use-theme';
import { AppText } from '@shared/ui/typography/text';

interface LoaderProps {
  message?: string;
  style?: ViewStyle;
}

export const Loader: React.FC<LoaderProps> = ({ message, style }) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
      {message && (
        <AppText
          variant="bodySmall"
          style={{ marginTop: theme.spacing.sm, color: theme.colors.textSecondary }}
        >
          {message}
        </AppText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
});
