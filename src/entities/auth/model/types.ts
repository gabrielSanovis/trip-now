export interface AuthUser {
  id: string;
  name: string;
  username: string;
}

export interface AuthSession {
  token: string;
  user: AuthUser;
}
