import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomePageContainer } from '@pages/home';
import { ItineraryPageContainer, SavedItineraryPageContainer } from '@pages/itinerary';
import { LoginPageContainer } from '@pages/login';
import { RegisterPageContainer } from '@pages/register';
import { SavedItinerariesPageContainer } from '@pages/saved-itineraries';
import { Itinerary } from '@entities/itinerary';

export type RootStackParamList = {
  Home: undefined;
  Itinerary: { itinerary: Itinerary };
  SavedItineraryDetails: { id: string };
  Login: undefined;
  Register: undefined;
  SavedItineraries: undefined;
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
        <Stack.Screen name="SavedItineraryDetails" component={SavedItineraryPageContainer} />
        <Stack.Screen name="Login" component={LoginPageContainer} />
        <Stack.Screen name="Register" component={RegisterPageContainer} />
        <Stack.Screen name="SavedItineraries" component={SavedItinerariesPageContainer} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
