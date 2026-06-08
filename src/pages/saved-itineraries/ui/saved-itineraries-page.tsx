import React from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTheme } from '@shared/hooks/use-theme';
import { AppText } from '@shared/ui/typography';
import { useSavedItineraries } from '@features/save-itinerary/hooks/use-saved-itineraries';
import { SAVED_ITINERARIES_QUERY_KEY } from '@features/save-itinerary/hooks/use-saved-itineraries';
import { deleteSavedItinerary, SavedItinerarySummaryDto } from '@entities/itinerary/api/saved-itinerary.api';

interface SavedItinerariesPageProps {
  onBack: () => void;
  onItineraryPress: (id: string) => void;
}

export const SavedItinerariesPage: React.FC<SavedItinerariesPageProps> = ({ onBack, onItineraryPress }) => {
  const { theme } = useTheme();
  const { data: itineraries, isLoading, isError, savedCount } = useSavedItineraries();
  const queryClient = useQueryClient();

  const safeAreaStyle: ViewStyle = {
    flex: 1,
    backgroundColor: theme.colors.background,
  };

  const headerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  };

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteSavedItinerary(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SAVED_ITINERARIES_QUERY_KEY });
    },
  });

  const handleDelete = (item: SavedItinerarySummaryDto) => {
    Alert.alert(
      'Remover itinerário',
      `Deseja remover o itinerário de ${item.destination}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: () => deleteMutation.mutate(item.id),
        },
      ],
    );
  };

  const renderItem = ({ item }: { item: SavedItinerarySummaryDto }) => {
    const cardStyle: ViewStyle = {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.md,
      marginBottom: theme.spacing.sm,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      ...theme.shadows.sm,
    };

    return (
      <TouchableOpacity
        style={cardStyle}
        onPress={() => onItineraryPress(item.id)}
      >
        <View style={{ flex: 1 }}>
          <AppText variant="label" style={{ color: theme.colors.textPrimary }}>
            {item.destination}
          </AppText>
          <AppText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: 2 }}>
            {item.estimatedDuration} · {new Date(item.savedAt).toLocaleDateString('pt-BR')}
          </AppText>
        </View>
        <TouchableOpacity
          onPress={() => handleDelete(item)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <AppText variant="caption" style={{ color: theme.colors.error }}>
            Remover
          </AppText>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={safeAreaStyle} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={headerStyle}>
        <TouchableOpacity onPress={onBack} style={styles.back} hitSlop={styles.hitSlop}>
          <AppText variant="label" style={{ color: theme.colors.primary }}>
            ← Voltar
          </AppText>
        </TouchableOpacity>
        <AppText variant="label" style={styles.headerTitle}>
          Meus Itinerários
        </AppText>
        <AppText variant="caption" style={{ width: 80, textAlign: 'right', color: theme.colors.textSecondary }}>
          {savedCount}/10
        </AppText>
      </View>

      {/* Content */}
      {isLoading && (
        <View style={styles.center}>
          <ActivityIndicator color={theme.colors.primary} />
        </View>
      )}

      {isError && (
        <View style={styles.center}>
          <AppText variant="body" style={{ color: theme.colors.error }}>
            Erro ao carregar seus itinerários.
          </AppText>
        </View>
      )}

      {!isLoading && !isError && (itineraries?.length ?? 0) === 0 && (
        <View style={styles.center}>
          <AppText variant="body" style={{ color: theme.colors.textSecondary, textAlign: 'center' }}>
            Você ainda não salvou nenhum itinerário.{'\n'}Gere um na tela inicial!
          </AppText>
        </View>
      )}

      {!isLoading && !isError && (itineraries?.length ?? 0) > 0 && (
        <FlatList
          data={itineraries}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{
            padding: theme.spacing.md,
          }}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  back: {
    width: 80,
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
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
});
