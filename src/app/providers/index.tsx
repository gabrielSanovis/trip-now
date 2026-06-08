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
 * AuthProvider wraps QueryProvider so queries can read the authenticated user.
 */
export const AppProviders: React.FC<AppProvidersProps> = ({ children }) => {
  return (
    <SafeAreaProvider>
      <ThemeProvider defaultMode="system">
        <AuthProvider>
          <QueryProvider>{children}</QueryProvider>
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
};
