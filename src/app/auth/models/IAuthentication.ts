export interface IAuthentication {
  accessToken: string;
  refreshToken: string;
  expiresAt: number; // timestamp
  user: IUser;
  provider?: 'local' | 'oauth2' | string;
}

export interface IUser {
  id: string;
  username: string;
  email: string;
  displayName?: string;
  avatarUrl?: string;
  roles?: string[];
  claims?: Record<string, unknown>;
}
