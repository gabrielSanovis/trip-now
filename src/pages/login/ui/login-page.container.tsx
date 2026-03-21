import React, { useCallback, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LoginPageView } from './login-page.view';
import { useLogin } from '@features/auth';
import { useAuth } from '@app/providers/auth-provider';
import { AuthStackParamList } from '@app/router';

type LoginNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Login'>;

export const LoginPageContainer: React.FC = () => {
  const navigation = useNavigation<LoginNavigationProp>();
  const { signIn } = useAuth();
  const { status, error, handleLogin } = useLogin();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = useCallback(async () => {
    const session = await handleLogin(username, password);
    if (session) {
      await signIn(session.token, session.user);
    }
  }, [handleLogin, username, password, signIn]);

  const handleGoToRegister = useCallback(() => {
    navigation.navigate('Register');
  }, [navigation]);

  return (
    <LoginPageView
      username={username}
      password={password}
      error={error}
      loading={status === 'loading'}
      onChangeUsername={setUsername}
      onChangePassword={setPassword}
      onSubmit={handleSubmit}
      onGoToRegister={handleGoToRegister}
    />
  );
};
