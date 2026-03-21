import React, { useCallback, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RegisterPageView } from './register-page.view';
import { useRegister } from '@features/auth';
import { useAuth } from '@app/providers/auth-provider';
import { AuthStackParamList } from '@app/router';

type RegisterNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Register'>;

export const RegisterPageContainer: React.FC = () => {
  const navigation = useNavigation<RegisterNavigationProp>();
  const { signIn } = useAuth();
  const { status, error, handleRegister } = useRegister();
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = useCallback(async () => {
    const session = await handleRegister(name, username, password);
    if (session) {
      await signIn(session.token, session.user);
    }
  }, [handleRegister, name, username, password, signIn]);

  const handleGoToLogin = useCallback(() => {
    navigation.navigate('Login');
  }, [navigation]);

  return (
    <RegisterPageView
      name={name}
      username={username}
      password={password}
      error={error}
      loading={status === 'loading'}
      onChangeName={setName}
      onChangeUsername={setUsername}
      onChangePassword={setPassword}
      onSubmit={handleSubmit}
      onGoToLogin={handleGoToLogin}
    />
  );
};
