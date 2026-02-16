import { IUser } from './IAuthentication';

export interface IAuthenticationService {
  login(username: string, password: string): Promise<void>;
  logout(): Promise<void>;
  isAuthenticated(): Promise<boolean>;
  getUser(): Promise<IUser | null>;
}
