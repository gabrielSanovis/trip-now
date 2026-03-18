import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Button } from '@shared/ui/button';
import { AppText } from '@shared/ui/typography';
import { Loader } from '@shared/ui/loader';
import { useTheme } from '@shared/hooks/use-theme';

type GenerationStatus = 'idle' | 'locating' | 'generating' | 'success' | 'error';

interface GenerateItineraryViewProps {
  status: GenerationStatus;
  error: string | null;
  onGenerate: () => void;
}

const STATUS_MESSAGES: Record<string, string> = {
  locating: 'Obtendo sua localização...',
  generating: 'Gerando seu itinerário com IA (pode levar até 10s)...',
};

export const GenerateItineraryView: React.FC<GenerateItineraryViewProps> = ({
  status,
  error,
  onGenerate,
}) => {
  const { theme } = useTheme();
  const isLoading = status === 'locating' || status === 'generating';

  const containerStyle: ViewStyle = {
    alignItems: 'center',
    gap: theme.spacing.md,
  };

  return (
    <View style={containerStyle}>
      {isLoading ? (
        <Loader message={STATUS_MESSAGES[status]} />
      ) : (
        <Button
          label="Gerar Itinerário"
          onPress={onGenerate}
          variant="primary"
          size="lg"
          style={styles.button}
        />
      )}

      {status === 'error' && error && (
        <AppText
          variant="bodySmall"
          style={{ color: theme.colors.error, textAlign: 'center' }}
        >
          {error}
        </AppText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    width: '100%',
    maxWidth: 320,
  },
});
