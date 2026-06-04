import { UserRole } from '../core/types'
import { useI18n } from '../i18n/useI18n'
import { Translations } from '../i18n/translations'

const ROLE_KEY: Record<UserRole, keyof Translations> = {
  guest: 'roleGuest',
  user: 'roleUser',
  premium: 'rolePremium',
  manager: 'roleManager',
  admin: 'roleAdmin',
}

interface RoleBadgeProps {
  role: UserRole
}

export function RoleBadge({ role }: RoleBadgeProps) {
  const { t } = useI18n()
  return (
    <span className={`role-badge ${role}`}>
      {t(ROLE_KEY[role])}
    </span>
  )
}
