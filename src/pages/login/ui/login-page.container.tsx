import React, { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LoginScreen } from '@features/auth/ui/LoginScreen';
import { RootStackParamList } from '@app/router';

type LoginNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

export const LoginPageContainer: React.FC = () => {
  const navigation = useNavigation<LoginNavigationProp>();

  const handleBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Home');
    }
  }, [navigation]);

  const handleNavigateToRegister = useCallback(() => {
    navigation.replace('Register');
  }, [navigation]);

  return (
    <LoginScreen
      onNavigateToRegister={handleNavigateToRegister}
      onBack={handleBack}
    />
  );
};
