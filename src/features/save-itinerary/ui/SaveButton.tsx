import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '@shared/hooks/use-theme';
import { Button } from '@shared/ui/button';
import { AppText } from '@shared/ui/typography';
import { Itinerary } from '@entities/itinerary';
import { useSaveItinerary } from '../hooks/use-save-itinerary';
import { useSavedItineraries } from '../hooks/use-saved-itineraries';
import { useAuth } from '@features/auth/hooks/use-auth';
import { ApiError } from '@shared/api/types';

interface SaveButtonProps {
  itinerary: Itinerary;
  onLoginRequired?: () => void;
}

/**
 * Conditionally renders a save button based on auth state and itinerary limit.
 * - Not logged in → shows "Entre para salvar" which triggers navigation to Login
 * - Limit reached (frontend check OR 403 from backend) → button disabled with counter
 * - Otherwise → save button with loading/success/error state
 */
export const SaveButton: React.FC<SaveButtonProps> = ({ itinerary, onLoginRequired }) => {
  const { theme } = useTheme();
  const { user } = useAuth();
  const { mutate, isPending, isSuccess, isError, error } = useSaveItinerary();
  const { savedCount, hasReachedLimit } = useSavedItineraries();

  const containerStyle: ViewStyle = {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  };

  // 403 from backend = limit exceeded (covers stale frontend count)
  const isBackendLimitError =
    isError && error instanceof ApiError && error.statusCode === 403;

  // Resolve the error message to display
  const errorMessage = (() => {
    if (!isError) return null;
    if (isBackendLimitError) return 'Você atingiu o limite de 10 itinerários salvos.';
    if (error instanceof ApiError && error.message) return error.message;
    return 'Erro ao salvar. Tente novamente.';
  })();

  if (!user) {
    return (
      <View style={containerStyle}>
        <Button
          label="Entre para salvar este itinerário"
          onPress={onLoginRequired ?? (() => {})}
          variant="outline"
        />
      </View>
    );
  }

  if (hasReachedLimit || isBackendLimitError) {
    return (
      <View style={containerStyle}>
        <View style={styles.limitRow}>
          <AppText variant="caption" style={{ color: theme.colors.warning }}>
            ⚠ Limite de 10/10 itinerários atingido
          </AppText>
        </View>
        <Button
          label="Salvar Itinerário"
          onPress={() => {}}
          variant="primary"
          disabled
        />
      </View>
    );
  }

  return (
    <View style={containerStyle}>
      {isSuccess && (
        <AppText
          variant="caption"
          style={[styles.feedback, { color: theme.colors.success }]}
        >
          ✓ Itinerário salvo com sucesso!
        </AppText>
      )}
      {isError && errorMessage && (
        <AppText
          variant="caption"
          style={[styles.feedback, { color: theme.colors.error }]}
        >
          {errorMessage}
        </AppText>
      )}
      {!isSuccess && (
        <>
          <AppText
            variant="caption"
            style={{ color: theme.colors.textSecondary, marginBottom: 8 }}
          >
            {savedCount}/10 itinerários salvos
          </AppText>
          <Button
            label={isPending ? 'Salvando...' : 'Salvar Itinerário'}
            onPress={() => mutate(itinerary)}
            loading={isPending}
            variant="primary"
          />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  limitRow: {
    alignItems: 'center',
    marginBottom: 8,
  },
  feedback: {
    textAlign: 'center',
    marginBottom: 8,
  },
});
