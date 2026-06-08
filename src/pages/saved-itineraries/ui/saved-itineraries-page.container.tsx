import React, { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SavedItinerariesPage } from './saved-itineraries-page';
import { RootStackParamList } from '@app/router';

type SavedItinerariesNavigationProp = NativeStackNavigationProp<RootStackParamList, 'SavedItineraries'>;

export const SavedItinerariesPageContainer: React.FC = () => {
  const navigation = useNavigation<SavedItinerariesNavigationProp>();

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleItineraryPress = useCallback(
    (id: string) => {
      navigation.navigate('SavedItineraryDetails', { id });
    },
    [navigation],
  );

  return (
    <SavedItinerariesPage
      onBack={handleBack}
      onItineraryPress={handleItineraryPress}
    />
  );
};

