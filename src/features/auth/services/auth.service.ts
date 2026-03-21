import { authApi, AuthSession, AuthUser } from '@entities/auth';

export const authService = {
  login: async (username: string, password: string): Promise<AuthSession> => {
    return authApi.login({ username, password });
  },

  register: async (
    name: string,
    username: string,
    password: string,
  ): Promise<AuthSession> => {
    return authApi.register({ name, username, password });
  },

  me: async (token: string): Promise<AuthUser> => {
    return authApi.me(token);
  },
};
