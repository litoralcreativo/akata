export interface IAuthorizationService {
  roles: string[];
  permissions: string[];
  claims?: Record<string, unknown>;
  isAuthorized: (action: string, resource?: string) => boolean;
}
