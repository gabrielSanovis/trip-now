import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomePageContainer } from '@pages/home';
import { ItineraryPageContainer } from '@pages/itinerary';
import { Itinerary } from '@entities/itinerary';

export type RootStackParamList = {
  Home: undefined;
  Itinerary: { itinerary: Itinerary };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const Router: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
      >
        <Stack.Screen name="Home" component={HomePageContainer} />
        <Stack.Screen name="Itinerary" component={ItineraryPageContainer} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
