import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthenticationMockService } from './authentication.mock';

// Guard para rutas que requieren estar autenticado
export const authGuard: CanActivateFn = async () => {
  const auth = inject(AuthenticationMockService);
  const router = inject(Router);
  const isAuth = await auth.isAuthenticated();
  if (!isAuth) {
    router.navigateByUrl('/auth/login');
    return false;
  }
  return true;
};

// Guard para rutas de login/register: si ya está autenticado, redirige a home
export const guestGuard: CanActivateFn = async () => {
  const auth = inject(AuthenticationMockService);
  const router = inject(Router);
  const isAuth = await auth.isAuthenticated();
  if (isAuth) {
    router.navigateByUrl('/');
    return false;
  }
  return true;
};
