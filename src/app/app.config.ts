import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  InjectionToken,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { AuthenticationMockService } from './auth/authentication.mock';
import { AuthorizationMockService } from './auth/authorization.mock';
import { AUTH_MOCK_PROVIDERS } from './auth/providers';

export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(), provideRouter(routes), ...AUTH_MOCK_PROVIDERS],
};
