import { useState, useCallback } from 'react';
import { authService } from '../services/auth.service';
import { ApiError } from '@shared/api/types';
import { AuthSession } from '@entities/auth';

type LoginStatus = 'idle' | 'loading' | 'success' | 'error';

interface UseLoginResult {
  status: LoginStatus;
  error: string | null;
  handleLogin: (username: string, password: string) => Promise<AuthSession | null>;
}

const ERROR_MESSAGES: Record<number, string> = {
  401: 'Usuário ou senha inválidos.',
  422: 'Dados inválidos. Verifique os campos e tente novamente.',
  408: 'A requisição demorou muito. Verifique sua conexão e tente novamente.',
};

export const useLogin = (): UseLoginResult => {
  const [status, setStatus] = useState<LoginStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const handleLogin = useCallback(async (username: string, password: string) => {
    setStatus('loading');
    setError(null);

    try {
      const session = await authService.login(username.trim(), password);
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
  }, []);

  return { status, error, handleLogin };
};
