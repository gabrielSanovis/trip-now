import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '@shared/ui/typography';
import { useTheme } from '@shared/hooks/use-theme';

interface HomePageViewProps {
  children: React.ReactNode;
  userName: string | null;
  onLogout: () => void;
}

export const HomePageView: React.FC<HomePageViewProps> = ({
  children,
  userName,
  onLogout,
}) => {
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
        <View style={styles.topRow}>
          <View>
            <AppText variant="caption" style={{ color: theme.colors.textSecondary }}>
              Ola
            </AppText>
            <AppText variant="label">
              {userName ? userName : 'Viajante'}
            </AppText>
          </View>
          <TouchableOpacity onPress={onLogout} activeOpacity={0.7}>
            <AppText variant="caption" style={{ color: theme.colors.primary }}>
              Sair
            </AppText>
          </TouchableOpacity>
        </View>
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
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
  },
  cta: {
    alignItems: 'center',
  },
});
