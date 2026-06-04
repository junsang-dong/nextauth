import { Navbar } from '../components/Navbar'
import { RoleBadge } from '../components/RoleBadge'
import { User, UserRole } from '../core/types'
import { useI18n } from '../i18n/useI18n'

const MOCK_USERS: User[] = [
  { id: 'user_admin', email: 'admin@test.com',   name: 'Admin',        role: 'admin',   provider: 'local',    createdAt: new Date(Date.now() - 86400000 * 30).toISOString() },
  { id: 'user_001',   email: 'user@test.com',    name: 'Regular User', role: 'user',    provider: 'local',    createdAt: new Date(Date.now() - 86400000 * 7).toISOString() },
  { id: 'user_002',   email: 'premium@test.com', name: 'Premium User', role: 'premium', provider: 'local',    createdAt: new Date(Date.now() - 86400000 * 3).toISOString() },
  { id: 'user_003',   email: 'manager@test.com', name: 'Manager',      role: 'manager', provider: 'neon',     createdAt: new Date(Date.now() - 86400000 * 14).toISOString() },
]

const ROLE_ORDER: UserRole[] = ['guest', 'user', 'premium', 'manager', 'admin']

export default function AdminPage() {
  const { t } = useI18n()

  const roleCounts = MOCK_USERS.reduce<Record<string, number>>((acc, u) => {
    acc[u.role] = (acc[u.role] ?? 0) + 1
    return acc
  }, {})

  return (
    <div className="layout">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title">{t('adminTitle')}</h1>
          <p className="page-subtitle">{t('adminSubtitle')}</p>
        </div>

        <div className="alert alert-warning">{t('adminWarning')}</div>

        <div className="card-grid" style={{ marginBottom: 24 }}>
          <div className="stat-card">
            <div className="stat-card-label">{t('totalUsers')}</div>
            <div className="stat-card-value">{MOCK_USERS.length}</div>
            <div className="stat-card-sub">{t('mockData')}</div>
          </div>
          {ROLE_ORDER.filter((r) => r !== 'guest').map((role) => (
            <div key={role} className="stat-card">
              <div className="stat-card-label"><RoleBadge role={role} /></div>
              <div className="stat-card-value">{roleCounts[role] ?? 0}</div>
              <div className="stat-card-sub">{role} role</div>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-title">{t('userList')}</div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>{t('colName')}</th>
                  <th>{t('colEmail')}</th>
                  <th>{t('colRole')}</th>
                  <th>{t('colProvider')}</th>
                  <th>{t('colJoined')}</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_USERS.map((u) => (
                  <tr key={u.id}>
                    <td style={{ fontWeight: 500 }}>{u.name ?? '—'}</td>
                    <td className="font-mono" style={{ fontSize: 12 }}>{u.email}</td>
                    <td><RoleBadge role={u.role} /></td>
                    <td><span className={`provider-badge ${u.provider}`}>{u.provider}</span></td>
                    <td className="text-muted">{new Date(u.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card mt-6">
          <div className="card-title">{t('rbacConfig')}</div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>{t('colRoute')}</th>
                  <th>{t('colMinRole')}</th>
                  <th>{t('colDescription')}</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { path: '/',          role: 'guest' as UserRole, desc: t('routePublic') },
                  { path: '/login',     role: 'guest' as UserRole, desc: t('routeLoginOnly') },
                  { path: '/dashboard', role: 'user' as UserRole,  desc: t('routeDashboard') },
                  { path: '/premium',   role: 'premium' as UserRole, desc: t('routePremium') },
                  { path: '/manager',   role: 'manager' as UserRole, desc: t('routeManager') },
                  { path: '/admin',     role: 'admin' as UserRole,  desc: t('routeAdminOnly') },
                ].map(({ path, role, desc }) => (
                  <tr key={path}>
                    <td className="font-mono">{path}</td>
                    <td><RoleBadge role={role} /></td>
                    <td className="text-muted">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
