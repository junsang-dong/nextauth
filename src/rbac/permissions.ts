import { UserRole } from '../core/types'
import { roleHasPermission } from './roles'

const ROUTE_PERMISSIONS: Record<string, UserRole> = {
  '/dashboard': 'user',
  '/premium': 'premium',
  '/manager': 'manager',
  '/admin': 'admin',
}

export function canAccessRoute(userRole: UserRole, path: string): boolean {
  const requiredRole = ROUTE_PERMISSIONS[path]
  if (!requiredRole) return true
  return roleHasPermission(userRole, requiredRole)
}
