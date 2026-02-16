import { Injectable, signal } from '@angular/core';
import { IAuthentication, IUser } from './models/IAuthentication';
import { IAuthenticationService } from './models/IAuthenticationService';

const MOCK_USER: IUser = {
  id: '1',
  username: 'mockuser',
  email: 'mock@demo.com',
  displayName: 'Mock User',
  avatarUrl: '',
  roles: ['user', 'admin'],
  claims: { department: 'IT' },
};

const MOCK_AUTH: IAuthentication = {
  accessToken: 'mock-access-token',
  refreshToken: 'mock-refresh-token',
  expiresAt: Date.now() + 3600 * 1000,
  user: MOCK_USER,
  provider: 'local',
};

@Injectable({ providedIn: 'root' })
export class AuthenticationMockService implements IAuthenticationService {
  private readonly _auth = signal<IAuthentication | null>(MOCK_AUTH);
  readonly auth = this._auth.asReadonly();

  login(email: string, password: string): Promise<void> {
    if (email !== MOCK_AUTH.user.email || password !== 'password') {
      return Promise.reject(new Error('Invalid credentials'));
    }
    this._auth.set(MOCK_AUTH);
    return Promise.resolve();
  }

  logout(): Promise<void> {
    this._auth.set(null);
    return Promise.resolve();
  }

  isAuthenticated(): Promise<boolean> {
    return Promise.resolve(this._auth() !== null);
  }

  getUser(): Promise<IUser | null> {
    return Promise.resolve(this._auth()?.user || null);
  }
}
