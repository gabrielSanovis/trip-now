import { useState, useCallback } from 'react';
import { authService } from '../services/auth.service';
import { ApiError } from '@shared/api/types';
import { AuthSession } from '@entities/auth';

type RegisterStatus = 'idle' | 'loading' | 'success' | 'error';

interface UseRegisterResult {
  status: RegisterStatus;
  error: string | null;
  handleRegister: (
    name: string,
    username: string,
    password: string,
  ) => Promise<AuthSession | null>;
}

const ERROR_MESSAGES: Record<number, string> = {
  409: 'Nome de usuário já existe. Escolha outro.',
  422: 'Dados inválidos. Verifique os campos e tente novamente.',
  408: 'A requisição demorou muito. Verifique sua conexão e tente novamente.',
};

export const useRegister = (): UseRegisterResult => {
  const [status, setStatus] = useState<RegisterStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const handleRegister = useCallback(
    async (name: string, username: string, password: string) => {
      setStatus('loading');
      setError(null);

      try {
        const session = await authService.register(name.trim(), username.trim(), password);
        setStatus('success');
        return session;
      } catch (err) {
        setStatus('error');
        if (err instanceof ApiError) {
          setError(ERROR_MESSAGES[err.statusCode] ?? err.message);
        } else {
          setError('Ocorreu um erro inesperado. Tente novamente.');
        }
        return null;
      }
    },
    [],
  );

  return { status, error, handleRegister };
};
