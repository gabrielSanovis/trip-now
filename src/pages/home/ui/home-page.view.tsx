import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '@shared/ui/typography';
import { useTheme } from '@shared/hooks/use-theme';

interface HomePageViewProps {
  children: React.ReactNode;
}

export const HomePageView: React.FC<HomePageViewProps> = ({ children }) => {
  const { theme } = useTheme();

  const safeAreaStyle: ViewStyle = {
    flex: 1,
    backgroundColor: theme.colors.background,
  };

  return (
    <SafeAreaView style={safeAreaStyle} edges={['top', 'bottom']}>
      <StatusBar
        barStyle={theme.colors.statusBar === 'dark' ? 'dark-content' : 'light-content'}
        backgroundColor={theme.colors.background}
      />

      <View style={styles.container}>
        {/* Hero Section */}
        <View style={[styles.hero, { gap: theme.spacing.sm }]}>
          <AppText variant="caption" style={{ color: theme.colors.primary, letterSpacing: 2 }}>
            TRIP NOW
          </AppText>
          <AppText variant="h1" style={{ color: theme.colors.textPrimary }}>
            Seu próximo{'\n'}destino, agora.
          </AppText>
          <AppText
            variant="body"
            style={{ color: theme.colors.textSecondary, maxWidth: 280 }}
          >
            Geramos um itinerário completo baseado em onde você está, no momento em que você está.
          </AppText>
        </View>

        {/* CTA Section */}
        <View style={[styles.cta, { gap: theme.spacing.md }]}>
          {children}
          <AppText variant="caption" style={{ color: theme.colors.textDisabled }}>
            Localização usada apenas para gerar seu itinerário.
          </AppText>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16, // theme.spacing.md
    justifyContent: 'space-between',
    paddingBottom: 48, // theme.spacing['2xl']
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
  },
  cta: {
    alignItems: 'center',
  },
});
