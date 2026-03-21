import React, { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomePageView } from './home-page.view';
import { GenerateItineraryContainer } from '@features/generate-itinerary';
import { Itinerary } from '@entities/itinerary';
import { RootStackParamList } from '@app/router';
import { useAuth } from '@app/providers/auth-provider';

type HomeNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

/**
 * Container — handles navigation side-effects.
 * Passes the onSuccess callback down to the feature.
 */
export const HomePageContainer: React.FC = () => {
  const navigation = useNavigation<HomeNavigationProp>();
  const { signOut, user } = useAuth();

  const handleItineraryGenerated = useCallback(
    (itinerary: Itinerary) => {
      navigation.navigate('Itinerary', { itinerary });
    },
    [navigation],
  );

  return (
    <HomePageView userName={user?.name ?? null} onLogout={signOut}>
      <GenerateItineraryContainer onSuccess={handleItineraryGenerated} />
    </HomePageView>
  );
};
