import React, { useCallback } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ItineraryPageView } from './itinerary-page.view';
import { RootStackParamList } from '@app/router';
import { useSavedItinerary } from '@features/save-itinerary/hooks/use-saved-itinerary';
import { AppText } from '@shared/ui/typography';
import { useTheme } from '@shared/hooks/use-theme';

type SavedRouteProp = RouteProp<RootStackParamList, 'SavedItineraryDetails'>;
type SavedNavigationProp = NativeStackNavigationProp<RootStackParamList, 'SavedItineraryDetails'>;

export const SavedItineraryPageContainer: React.FC = () => {
  const route = useRoute<SavedRouteProp>();
  const navigation = useNavigation<SavedNavigationProp>();
  const { theme } = useTheme();

  const { id } = route.params;
  const { data: savedDto, isLoading, isError } = useSavedItinerary(id);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleLoginRequired = useCallback(() => {
    navigation.navigate('Login');
  }, [navigation]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.colors.background }}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (isError || !savedDto) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.colors.background }}>
        <AppText variant="body" style={{ color: theme.colors.textSecondary }}>
          Erro ao carregar o itinerário.
        </AppText>
      </View>
    );
  }

  // Convert SavedItineraryDto back to Itinerary model for the view
  const itinerary = {
    destination: savedDto.destination,
    bestTimeToVisit: savedDto.bestTimeToVisit,
    estimatedDuration: savedDto.estimatedDuration,
    places: savedDto.places,
    tips: savedDto.tips,
    generatedAt: new Date(savedDto.generatedAt),
  };

  return (
    <ItineraryPageView
      itinerary={itinerary}
      onBack={handleBack}
      onLoginRequired={handleLoginRequired}
    />
  );
};
