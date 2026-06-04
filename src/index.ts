// Core
export { AuthProvider } from './core/AuthProvider'
export { AuthGuard } from './core/AuthGuard'
export { useAuth } from './core/useAuth'
export type {
  User,
  UserRole,
  AuthProviderType,
  LoginCredentials,
  IAuthProvider,
  AuthContextValue,
} from './core/types'

// Providers
export { LocalAuthProvider } from './providers/LocalAuthProvider'
export { NeonAuthProvider } from './providers/NeonAuthProvider'
export { SupabaseAuthProvider } from './providers/SupabaseAuthProvider'

// RBAC
export { roleHasPermission, ROLE_HIERARCHY } from './rbac/roles'
export { canAccessRoute } from './rbac/permissions'

// Config
export { authConfig } from './config/auth.config'
