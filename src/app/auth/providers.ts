import { InjectionToken, Provider } from '@angular/core';
import { IAuthenticationService } from './models/IAuthenticationService';
import { IAuthorizationService } from './models/IAuthorizationService';
import { AuthenticationMockService } from './authentication.mock';
import { AuthorizationMockService } from './authorization.mock';

export const AUTHENTICATION_MOCK_SERVICE = new InjectionToken<IAuthenticationService>(
  'IAuthenticationService',
);
export const AUTHORIZATION_MOCK_SERVICE = new InjectionToken<IAuthorizationService>(
  'IAuthorizationService',
);

export const AUTH_MOCK_PROVIDERS: Provider[] = [
  { provide: AUTHENTICATION_MOCK_SERVICE, useExisting: AuthenticationMockService },
  { provide: AUTHORIZATION_MOCK_SERVICE, useExisting: AuthorizationMockService },
];
