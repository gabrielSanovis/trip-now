import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@shared/hooks/use-theme';
import { Button } from '@shared/ui/button';
import { AppText } from '@shared/ui/typography';
import { useAuth } from '@features/auth/hooks/use-auth';

interface RegisterScreenProps {
  onNavigateToLogin: () => void;
  onBack: () => void;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({
  onNavigateToLogin,
  onBack,
}) => {
  const { theme } = useTheme();
  const { registerWithEmail } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const containerStyle: ViewStyle = {
    flex: 1,
    backgroundColor: theme.colors.background,
  };

  const inputStyle: TextStyle = {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderWidth: 1,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm + 4,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.fontSize.md,
    marginBottom: theme.spacing.sm,
  };

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError('Preencha todos os campos.');
      return;
    }
    if (password !== confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }
    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    setError(null);
    setIsLoading(true);
    try {
      await registerWithEmail(email.trim(), password, name.trim());
      onBack();
    } catch (e: unknown) {
      const msg = (e as { message?: string })?.message;
      if (msg?.includes('email-already-in-use')) {
        setError('Este e-mail já está em uso.');
      } else if (msg?.includes('invalid-email')) {
        setError('E-mail inválido.');
      } else {
        setError('Erro ao criar conta. Tente novamente.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={containerStyle} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={[styles.scroll, { padding: theme.spacing.lg }]}
          keyboardShouldPersistTaps="handled"
        >
          {/* Back */}
          <TouchableOpacity onPress={onBack} style={styles.back} hitSlop={styles.hitSlop}>
            <AppText variant="label" style={{ color: theme.colors.primary }}>
              ← Voltar
            </AppText>
          </TouchableOpacity>

          {/* Header */}
          <View style={{ marginBottom: theme.spacing.xl }}>
            <AppText variant="h2" style={{ color: theme.colors.textPrimary }}>
              Criar conta 🗺️
            </AppText>
            <AppText variant="body" style={{ color: theme.colors.textSecondary, marginTop: 4 }}>
              Salve e acesse seus itinerários de qualquer lugar
            </AppText>
          </View>

          {/* Error */}
          {error && (
            <View
              style={[
                styles.errorBox,
                { backgroundColor: `${theme.colors.error}22`, borderColor: theme.colors.error },
              ]}
            >
              <AppText variant="caption" style={{ color: theme.colors.error }}>
                {error}
              </AppText>
            </View>
          )}

          {/* Inputs */}
          <TextInput
            style={inputStyle}
            placeholder="Seu nome"
            placeholderTextColor={theme.colors.textDisabled}
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            autoComplete="name"
          />
          <TextInput
            style={inputStyle}
            placeholder="E-mail"
            placeholderTextColor={theme.colors.textDisabled}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
          <TextInput
            style={inputStyle}
            placeholder="Senha (mín. 6 caracteres)"
            placeholderTextColor={theme.colors.textDisabled}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoComplete="new-password"
          />
          <TextInput
            style={inputStyle}
            placeholder="Confirmar senha"
            placeholderTextColor={theme.colors.textDisabled}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            autoComplete="new-password"
          />

          {/* Register */}
          <Button
            label="Criar conta"
            onPress={handleRegister}
            loading={isLoading}
            style={{ marginTop: theme.spacing.sm }}
          />

          {/* Login link */}
          <TouchableOpacity
            onPress={onNavigateToLogin}
            style={{ marginTop: theme.spacing.lg, alignItems: 'center' }}
          >
            <AppText variant="body" style={{ color: theme.colors.textSecondary }}>
              Já tem conta?{' '}
              <AppText variant="body" style={{ color: theme.colors.primary }}>
                Entrar
              </AppText>
            </AppText>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
  },
  back: {
    marginBottom: 24,
  },
  hitSlop: {
    top: 10,
    bottom: 10,
    left: 10,
    right: 10,
  },
  errorBox: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
});
