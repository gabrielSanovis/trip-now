import React, { useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Itinerary, ItineraryPlace, PlaceCategory } from '@entities/itinerary';
import { AppText } from '@shared/ui/typography';
import { Card } from '@shared/ui/card';
import { useTheme } from '@shared/hooks/use-theme';

interface ItineraryWidgetViewProps {
  itinerary: Itinerary;
}

const CATEGORY_EMOJI: Record<PlaceCategory, string> = {
  Museum: '🏛️',
  Park: '🌳',
  Restaurant: '🍽️',
  Monument: '🗿',
  Beach: '🏖️',
  Market: '🛒',
  'Religious Site': '⛪',
  Entertainment: '🎭',
  Nature: '🌿',
};

const PlaceCard: React.FC<{ place: ItineraryPlace; index: number }> = ({ place, index }) => {
  const { theme } = useTheme();

  return (
    <Card style={[styles.placeCard, { marginBottom: theme.spacing.sm }]}>
      <View style={[styles.badgeRow, { marginBottom: theme.spacing.xs }]}>
        <View style={[styles.badge, { backgroundColor: theme.colors.primaryLight, borderRadius: theme.borderRadius.md }]}>
          <AppText variant="caption" style={{ color: theme.colors.primary }}>
            {CATEGORY_EMOJI[place.category]} {place.category}
          </AppText>
        </View>
      </View>

      <AppText variant="label">
        {index + 1}. {place.name}
      </AppText>

      <AppText variant="caption" style={[styles.visitTime, { color: theme.colors.accent }]}>
        ⏱ {place.estimatedVisitTime}
      </AppText>

      <AppText
        variant="bodySmall"
        style={{ marginTop: theme.spacing.xs, color: theme.colors.textSecondary }}
        numberOfLines={4}
      >
        {place.description}
      </AppText>
    </Card>
  );
};

const TipsSection: React.FC<{ tips: string[] }> = ({ tips }) => {
  const { theme } = useTheme();
  if (tips.length === 0) return null;

  return (
    <View style={{ marginTop: theme.spacing.lg }}>
      <AppText variant="h3" style={{ marginBottom: theme.spacing.sm }}>
        💡 Dicas
      </AppText>
      {tips.map((tip) => (
        <View key={tip} style={[styles.tipRow, { marginBottom: theme.spacing.sm }]}>
          <AppText variant="bodySmall" style={[styles.tipBullet, { color: theme.colors.primary }]}>
            •
          </AppText>
          <AppText variant="bodySmall" style={styles.tipText}>
            {tip}
          </AppText>
        </View>
      ))}
    </View>
  );
};

export const ItineraryWidgetView: React.FC<ItineraryWidgetViewProps> = ({ itinerary }) => {
  const { theme } = useTheme();

  const formattedDate = useMemo(
    () =>
      itinerary.generatedAt.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    [itinerary.generatedAt],
  );

  return (
    <ScrollView
      contentContainerStyle={{ padding: theme.spacing.md, paddingBottom: theme.spacing['3xl'] }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <AppText variant="h2">{itinerary.destination}</AppText>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm, marginTop: theme.spacing.sm }}>
          <Card style={{ paddingHorizontal: theme.spacing.sm, paddingVertical: theme.spacing.xs }}>
            <AppText variant="caption">🗓 {itinerary.estimatedDuration}</AppText>
          </Card>
          <Card style={{ paddingHorizontal: theme.spacing.sm, paddingVertical: theme.spacing.xs }}>
            <AppText variant="caption">🌤 {itinerary.bestTimeToVisit}</AppText>
          </Card>
        </View>

        <AppText variant="caption" style={{ marginTop: theme.spacing.sm, color: theme.colors.textDisabled }}>
          Gerado em {formattedDate}
        </AppText>
      </View>

      {/* Places */}
      <AppText variant="h3" style={{ marginTop: theme.spacing.lg, marginBottom: theme.spacing.sm }}>
        📍 Lugares para visitar
      </AppText>
      <View>
        {itinerary.places.map((place, index) => (
          <PlaceCard key={`${place.name}-${index}`} place={place} index={index} />
        ))}
      </View>

      {/* Tips */}
      <TipsSection tips={itinerary.tips} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: 'flex-start',
  },
  placeCard: {
    padding: 16,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  visitTime: {
    marginTop: 4,
  },
  tipRow: {
    flexDirection: 'row',
  },
  tipBullet: {
    marginRight: 6,
  },
  tipText: {
    flex: 1,
  },
});
