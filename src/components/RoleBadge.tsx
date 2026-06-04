import { UserRole } from '../core/types'

const ROLE_LABELS: Record<UserRole, string> = {
  guest: 'Guest',
  user: 'User',
  premium: 'Premium',
  manager: 'Manager',
  admin: 'Admin',
}

interface RoleBadgeProps {
  role: UserRole
}

export function RoleBadge({ role }: RoleBadgeProps) {
  return (
    <span className={`role-badge ${role}`}>
      {ROLE_LABELS[role]}
    </span>
  )
}
