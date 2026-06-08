import React from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Itinerary } from '@entities/itinerary';
import { ItineraryWidgetContainer } from '@widgets/itinerary-widget';
import { AppText } from '@shared/ui/typography';
import { useTheme } from '@shared/hooks/use-theme';
import { SaveButton } from '@features/save-itinerary/ui/SaveButton';
import { UserAvatar } from '@features/auth/ui/UserAvatar';

interface ItineraryPageViewProps {
  itinerary: Itinerary;
  onBack: () => void;
  onLoginRequired: () => void;
}

export const ItineraryPageView: React.FC<ItineraryPageViewProps> = ({
  itinerary,
  onBack,
  onLoginRequired,
}) => {
  const { theme } = useTheme();

  const safeAreaStyle: ViewStyle = {
    flex: 1,
    backgroundColor: theme.colors.background,
  };

  const headerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: theme.borderWidth.thin,
    borderBottomColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  };

  return (
    <SafeAreaView style={safeAreaStyle} edges={['top', 'bottom']}>
      <View style={headerStyle}>
        <TouchableOpacity onPress={onBack} style={styles.backButton} hitSlop={styles.hitSlop}>
          <AppText variant="label" style={{ color: theme.colors.primary }}>
            ← Voltar
          </AppText>
        </TouchableOpacity>
        <AppText variant="label" style={styles.headerTitle}>
          Seu Itinerário
        </AppText>
        <View style={[styles.backButton, styles.avatarContainer]}>
          <UserAvatar />
        </View>
      </View>

      <ItineraryWidgetContainer itinerary={itinerary} />

      <SaveButton itinerary={itinerary} onLoginRequired={onLoginRequired} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  backButton: {
    width: 80,
  },
  avatarContainer: {
    alignItems: 'flex-end',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
  },
  hitSlop: {
    top: 10,
    bottom: 10,
    left: 10,
    right: 10,
  },
});

