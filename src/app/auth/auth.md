# Authentication & Authorization

## Overview

This project uses JWT (JSON Web Token) for authentication and authorization. The system is designed to support access tokens, refresh tokens, and future integration with OAuth2 providers. User and permission models are extensible for enterprise scenarios.

---

## Authentication Flow

1. **User Login**: The user submits credentials (or authenticates via OAuth2).
2. **Token Issuance**: The backend returns an `accessToken` and a `refreshToken`.
3. **Token Storage**: Tokens are stored securely (e.g., HttpOnly cookies or local storage).
4. **Token Usage**: The `accessToken` is sent with each API request (usually in the Authorization header).
5. **Token Refresh**: When the `accessToken` expires, the client uses the `refreshToken` to obtain a new one.

### IAuthentication Interface

- `accessToken`: JWT for API access.
- `refreshToken`: JWT for refreshing access.
- `expiresAt`: Expiration timestamp.
- `user`: User profile (see IUser).
- `provider`: Authentication provider (local, oauth2, etc).

### IUser Interface

- `id`, `username`, `email`: User identity.
- `displayName`, `avatarUrl`: Optional profile info.
- `roles`, `claims`: Authorization context.

---

## Authorization Flow

1. **Role & Permission Assignment**: Users are assigned roles and permissions.
2. **Claim Evaluation**: Claims can be used for fine-grained access control.
3. **Authorization Check**: The system checks if the user is authorized for a given action/resource.

### IAuthorization Interface

- `roles`: List of user roles.
- `permissions`: List of explicit permissions.
- `claims`: Additional claims (optional).
- `isAuthorized(action, resource)`: Function to check if user can perform an action.

---

## JWT & OAuth2 Integration

- The system is ready for OAuth2 integration (Google, Microsoft, etc).
- User info and tokens can be mapped to the interfaces above.
- Claims and roles from OAuth2 providers are supported.

---

## Security Best Practices

- Store tokens securely (prefer HttpOnly cookies).
- Validate tokens on every API request.
- Use short-lived access tokens and long-lived refresh tokens.
- Revoke tokens on logout or suspicious activity.

---

## Example Usage

```typescript
const auth: IAuthentication = {
  accessToken: 'jwt-access-token',
  refreshToken: 'jwt-refresh-token',
  expiresAt: 1700000000,
  user: {
    id: 'user123',
    username: 'jdoe',
    email: 'jdoe@example.com',
    roles: ['admin'],
    claims: { department: 'IT' },
  },
  provider: 'oauth2',
};

const authorization: IAuthorization = {
  roles: ['admin'],
  permissions: ['read', 'write'],
  isAuthorized: (action) => ['read', 'write'].includes(action),
};
```
