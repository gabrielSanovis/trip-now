import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  StatusBar,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '@shared/ui/typography';
import { useTheme } from '@shared/hooks/use-theme';
import { UserAvatar } from '@features/auth/ui/UserAvatar';
import { useAuth } from '@features/auth/hooks/use-auth';
import { useSavedItineraries } from '@features/save-itinerary/hooks/use-saved-itineraries';

interface HomePageViewProps {
  children: React.ReactNode;
  onViewAllItineraries: () => void;
  onItineraryPress: (id: string) => void;
  onLogin: () => void;
}

export const HomePageView: React.FC<HomePageViewProps> = ({
  children,
  onViewAllItineraries,
  onItineraryPress,
  onLogin,
}) => {
  const { theme } = useTheme();
  const { user } = useAuth();
  const { recentThree, savedCount, isLoading } = useSavedItineraries();

  const safeAreaStyle: ViewStyle = {
    flex: 1,
    backgroundColor: theme.colors.background,
  };

  const headerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.sm,
  };

  return (
    <SafeAreaView style={safeAreaStyle} edges={['top', 'bottom']}>
      <StatusBar
        barStyle={theme.colors.statusBar === 'dark' ? 'dark-content' : 'light-content'}
        backgroundColor={theme.colors.background}
      />

      {/* Top bar */}
      <View style={headerStyle}>
        <AppText variant="caption" style={{ color: theme.colors.primary, letterSpacing: 2 }}>
          TRIP NOW
        </AppText>
        {user ? (
          <UserAvatar />
        ) : (
          <TouchableOpacity onPress={onLogin}>
            <AppText variant="caption" style={{ color: theme.colors.primary }}>
              Entrar
            </AppText>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        contentContainerStyle={[styles.scroll, { padding: theme.spacing.md }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={[styles.hero, { gap: theme.spacing.sm }]}>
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

        {/* CTA */}
        <View style={[styles.cta, { gap: theme.spacing.md, marginTop: theme.spacing.xl }]}>
          {children}
          <AppText variant="caption" style={{ color: theme.colors.textDisabled }}>
            Localização usada apenas para gerar seu itinerário.
          </AppText>
        </View>

        {/* Recent Itineraries — only for logged-in users */}
        {user && !isLoading && recentThree.length > 0 && (
          <View style={{ marginTop: theme.spacing.xl }}>
            <View style={[styles.sectionHeader]}>
              <AppText variant="label" style={{ color: theme.colors.textPrimary }}>
                Itinerários recentes
              </AppText>
              <TouchableOpacity onPress={onViewAllItineraries}>
                <AppText variant="caption" style={{ color: theme.colors.primary }}>
                  Ver todos ({savedCount})
                </AppText>
              </TouchableOpacity>
            </View>

            {recentThree.map((item) => {
              const cardStyle: ViewStyle = {
                backgroundColor: theme.colors.surface,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing.md,
                marginTop: theme.spacing.sm,
                ...theme.shadows.sm,
              };
              return (
                <TouchableOpacity
                  key={item.id}
                  style={cardStyle}
                  onPress={() => onItineraryPress(item.id)}
                >
                  <AppText variant="label" style={{ color: theme.colors.textPrimary }}>
                    {item.destination}
                  </AppText>
                  <AppText
                    variant="caption"
                    style={{ color: theme.colors.textSecondary, marginTop: 2 }}
                  >
                    {item.estimatedDuration} · {new Date(item.savedAt).toLocaleDateString('pt-BR')}
                  </AppText>
                </TouchableOpacity>
              );
            })}

            <TouchableOpacity
              onPress={onViewAllItineraries}
              style={[
                styles.viewAllButton,
                {
                  marginTop: theme.spacing.sm,
                  borderColor: theme.colors.border,
                  borderRadius: theme.borderRadius.md,
                },
              ]}
            >
              <AppText variant="caption" style={{ color: theme.colors.primary }}>
                + Ver todos os itinerários
              </AppText>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    paddingBottom: 48,
  },
  hero: {
    marginTop: 24,
  },
  cta: {
    alignItems: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  viewAllButton: {
    borderWidth: 1,
    padding: 12,
    alignItems: 'center',
  },
});

