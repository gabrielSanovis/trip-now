import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '@shared/theme';
import { QueryProvider } from './query-provider';
import { AuthProvider } from './auth-provider';

interface AppProvidersProps {
  children: React.ReactNode;
}

/**
 * Composes all global providers in the correct order.
 * ThemeProvider must wrap everything so UI components can access the theme.
 */
export const AppProviders: React.FC<AppProvidersProps> = ({ children }) => {
  return (
    <SafeAreaProvider>
      <ThemeProvider defaultMode="system">
        <QueryProvider>
          <AuthProvider>{children}</AuthProvider>
        </QueryProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
};
