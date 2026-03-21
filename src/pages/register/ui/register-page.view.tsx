import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '@shared/ui/typography';
import { Button } from '@shared/ui/button';
import { useTheme } from '@shared/hooks/use-theme';

interface RegisterPageViewProps {
  name: string;
  username: string;
  password: string;
  error: string | null;
  loading: boolean;
  onChangeName: (value: string) => void;
  onChangeUsername: (value: string) => void;
  onChangePassword: (value: string) => void;
  onSubmit: () => void;
  onGoToLogin: () => void;
}

export const RegisterPageView: React.FC<RegisterPageViewProps> = ({
  name,
  username,
  password,
  error,
  loading,
  onChangeName,
  onChangeUsername,
  onChangePassword,
  onSubmit,
  onGoToLogin,
}) => {
  const { theme } = useTheme();

  const safeAreaStyle: ViewStyle = {
    flex: 1,
    backgroundColor: theme.colors.background,
  };

  const inputStyle = {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    color: theme.colors.textPrimary,
  };

  const canSubmit =
    name.trim().length > 0 && username.trim().length > 0 && password.length >= 6;

  return (
    <SafeAreaView style={safeAreaStyle} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <AppText variant="caption" style={{ color: theme.colors.primary, letterSpacing: 2 }}>
            TRIP NOW
          </AppText>
          <AppText variant="h2">Crie sua conta</AppText>
          <AppText variant="bodySmall" style={{ marginTop: theme.spacing.xs }}>
            Um minuto e voce ja pode gerar itinerarios.
          </AppText>
        </View>

        <View style={[styles.form, { gap: theme.spacing.sm }]}>
          <View style={styles.field}>
            <AppText variant="caption">Nome</AppText>
            <TextInput
              value={name}
              onChangeText={onChangeName}
              placeholder="Seu nome"
              placeholderTextColor={theme.colors.textDisabled}
              autoCapitalize="words"
              style={[styles.input, inputStyle]}
              returnKeyType="next"
            />
          </View>

          <View style={styles.field}>
            <AppText variant="caption">Usuario</AppText>
            <TextInput
              value={username}
              onChangeText={onChangeUsername}
              placeholder="Escolha um usuario"
              placeholderTextColor={theme.colors.textDisabled}
              autoCapitalize="none"
              autoCorrect={false}
              style={[styles.input, inputStyle]}
              returnKeyType="next"
            />
          </View>

          <View style={styles.field}>
            <AppText variant="caption">Senha</AppText>
            <TextInput
              value={password}
              onChangeText={onChangePassword}
              placeholder="Crie uma senha"
              placeholderTextColor={theme.colors.textDisabled}
              secureTextEntry
              style={[styles.input, inputStyle]}
              returnKeyType="done"
              onSubmitEditing={onSubmit}
            />
          </View>

          {error ? (
            <AppText variant="bodySmall" style={{ color: theme.colors.error }}>
              {error}
            </AppText>
          ) : null}

          <Button
            label={loading ? 'Criando...' : 'Criar conta'}
            onPress={onSubmit}
            loading={loading}
            disabled={!canSubmit || loading}
          />

          <TouchableOpacity onPress={onGoToLogin} activeOpacity={0.7}>
            <AppText variant="bodySmall" style={{ textAlign: 'center', color: theme.colors.primary }}>
              Ja tem conta? Fazer login
            </AppText>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 24,
    justifyContent: 'space-between',
  },
  header: {
    marginTop: 12,
  },
  form: {
    marginBottom: 24,
  },
  field: {
    gap: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
});
