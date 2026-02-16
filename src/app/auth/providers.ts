import { InjectionToken, Provider } from '@angular/core';
import { IAuthenticationService } from './models/IAuthenticationService';
import { IAuthorizationService } from './models/IAuthorizationService';
import { AuthenticationMockService } from './authentication.mock';
import { AuthorizationMockService } from './authorization.mock';

export const AuthenticationService = new InjectionToken<IAuthenticationService>(
  'IAuthenticationService',
);
export const AuthorizationService = new InjectionToken<IAuthorizationService>(
  'IAuthorizationService',
);

export const AUTH_MOCK_PROVIDERS: Provider[] = [
  { provide: AuthenticationService, useExisting: AuthenticationMockService },
  { provide: AuthorizationService, useExisting: AuthorizationMockService },
];
