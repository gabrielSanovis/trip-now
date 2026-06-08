import React, { useCallback } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ItineraryPageView } from './itinerary-page.view';
import { RootStackParamList } from '@app/router';

type ItineraryRouteProp = RouteProp<RootStackParamList, 'Itinerary'>;
type ItineraryNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Itinerary'>;

export const ItineraryPageContainer: React.FC = () => {
  const route = useRoute<ItineraryRouteProp>();
  const navigation = useNavigation<ItineraryNavigationProp>();

  const { itinerary } = route.params;

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleLoginRequired = useCallback(() => {
    navigation.navigate('Login');
  }, [navigation]);

  return (
    <ItineraryPageView
      itinerary={itinerary}
      onBack={handleBack}
      onLoginRequired={handleLoginRequired}
    />
  );
};

