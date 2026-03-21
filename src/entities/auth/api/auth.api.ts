import { apiClient } from '@shared/api/client';
import { AuthSession, AuthUser } from '../model/types';

export interface RegisterPayload {
  name: string;
  username: string;
  password: string;
}

export interface LoginPayload {
  username: string;
  password: string;
}

export const authApi = {
  register: async (payload: RegisterPayload): Promise<AuthSession> => {
    return apiClient.post<AuthSession, RegisterPayload>('/api/auth/register', payload);
  },

  login: async (payload: LoginPayload): Promise<AuthSession> => {
    return apiClient.post<AuthSession, LoginPayload>('/api/auth/login', payload);
  },

  me: async (token: string): Promise<AuthUser> => {
    return apiClient.get<AuthUser>('/api/auth/me', {
      Authorization: `Bearer ${token}`,
    });
  },
};
