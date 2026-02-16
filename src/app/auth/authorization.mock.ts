import { Injectable, signal } from '@angular/core';
import { IAuthorizationService } from './models/IAuthorizationService';

const MOCK_ROLES = ['user', 'admin'];
const MOCK_PERMISSIONS = ['read', 'write', 'delete'];

@Injectable({ providedIn: 'root' })
export class AuthorizationMockService implements IAuthorizationService {
  roles = MOCK_ROLES;
  permissions = MOCK_PERMISSIONS;
  claims = { department: 'IT', region: 'EU' };

  isAuthorized = (action: string, resource?: string) => {
    return this.permissions.includes(action);
  };
}
