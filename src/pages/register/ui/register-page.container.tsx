import React, { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RegisterScreen } from '@features/auth/ui/RegisterScreen';
import { RootStackParamList } from '@app/router';

type RegisterNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Register'>;

export const RegisterPageContainer: React.FC = () => {
  const navigation = useNavigation<RegisterNavigationProp>();

  const handleBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Home');
    }
  }, [navigation]);

  const handleNavigateToLogin = useCallback(() => {
    navigation.replace('Login');
  }, [navigation]);

  return (
    <RegisterScreen
      onNavigateToLogin={handleNavigateToLogin}
      onBack={handleBack}
    />
  );
};
