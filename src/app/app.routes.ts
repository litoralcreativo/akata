import { Routes } from '@angular/router';
import { HomeComponent } from './common/home';
import { LoginComponent } from './auth/login.component';
import { authGuard, guestGuard } from './auth/auth.guards';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    canActivate: [authGuard],
  },
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        component: LoginComponent,
        canActivate: [guestGuard],
      },
      {
        path: 'register',
        component: LoginComponent,
        canActivate: [guestGuard],
      },
      {
        path: '**',
        redirectTo: 'login',
      },
    ],
  },
];
