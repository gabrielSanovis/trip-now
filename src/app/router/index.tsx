import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomePageContainer } from '@pages/home';
import { ItineraryPageContainer } from '@pages/itinerary';
import { Itinerary } from '@entities/itinerary';
import { LoginPageContainer } from '@pages/login';
import { RegisterPageContainer } from '@pages/register';
import { useAuth } from '@app/providers/auth-provider';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { useTheme } from '@shared/hooks/use-theme';

export type RootStackParamList = {
  Home: undefined;
  Itinerary: { itinerary: Itinerary };
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

const AppStack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();

export const Router: React.FC = () => {
  const { status } = useAuth();
  const { theme } = useTheme();

  if (status === 'loading') {
    return (
      <View style={[styles.loader, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {status === 'authenticated' ? (
        <AppStack.Navigator
          initialRouteName="Home"
          screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
        >
          <AppStack.Screen name="Home" component={HomePageContainer} />
          <AppStack.Screen name="Itinerary" component={ItineraryPageContainer} />
        </AppStack.Navigator>
      ) : (
        <AuthStack.Navigator
          initialRouteName="Login"
          screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
        >
          <AuthStack.Screen name="Login" component={LoginPageContainer} />
          <AuthStack.Screen name="Register" component={RegisterPageContainer} />
        </AuthStack.Navigator>
      )}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
