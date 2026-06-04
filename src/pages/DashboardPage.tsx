import { useNavigate } from 'react-router-dom'
import { useAuth } from '../core/useAuth'
import { Navbar } from '../components/Navbar'
import { RoleBadge } from '../components/RoleBadge'
import { useI18n } from '../i18n/useI18n'

export default function DashboardPage() {
  const { user, hasRole } = useAuth()
  const { t } = useI18n()
  const navigate = useNavigate()

  if (!user) return null

  const createdAt = new Date(user.createdAt).toLocaleDateString(undefined, {
    year: 'numeric', month: 'long', day: 'numeric',
  })

  return (
    <div className="layout">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title">{t('dashboardTitle')}</h1>
          <p className="page-subtitle">
            {t('dashboardWelcome', { name: user.name ?? user.email })}
          </p>
        </div>

        <div className="card-grid">
          <div className="card">
            <div className="card-title">{t('accountInfo')}</div>
            <div className="info-row">
              <span className="info-label">{t('labelName')}</span>
              <span className="info-value">{user.name ?? '—'}</span>
            </div>
            <div className="info-row">
              <span className="info-label">{t('labelEmail')}</span>
              <span className="info-value font-mono" style={{ fontSize: 12 }}>{user.email}</span>
            </div>
            <div className="info-row">
              <span className="info-label">{t('labelRole')}</span>
              <RoleBadge role={user.role} />
            </div>
            <div className="info-row">
              <span className="info-label">{t('labelProvider')}</span>
              <span className={`provider-badge ${user.provider}`}>{user.provider}</span>
            </div>
            <div className="info-row">
              <span className="info-label">{t('labelJoined')}</span>
              <span className="info-value">{createdAt}</span>
            </div>
            <div className="info-row">
              <span className="info-label">{t('labelUserId')}</span>
              <span className="info-value font-mono text-muted" style={{ fontSize: 11 }}>{user.id}</span>
            </div>
          </div>

          <div className="card">
            <div className="card-title">{t('accessFeatures')}</div>
            <AccessFeature label={t('featureBasic')}   desc={t('featureBasicDesc')}   allowed={hasRole('user')}    allowed_label={t('allowed')} blocked_label={t('blocked')} />
            <AccessFeature label={t('featurePremium')} desc={t('featurePremiumDesc')} allowed={hasRole('premium')} allowed_label={t('allowed')} blocked_label={t('blocked')} />
            <AccessFeature label={t('featureManager')} desc={t('featureManagerDesc')} allowed={hasRole('manager')} allowed_label={t('allowed')} blocked_label={t('blocked')} />
            <AccessFeature label={t('featureAdmin')}   desc={t('featureAdminDesc')}   allowed={hasRole('admin')}   allowed_label={t('allowed')} blocked_label={t('blocked')} />
          </div>
        </div>

        {hasRole('admin') && (
          <div className="mt-6">
            <div className="alert alert-info">
              <span>{t('adminAlert')}</span>
              <button
                className="btn"
                style={{ marginLeft: 'auto', padding: '4px 12px', background: '#2563eb', color: 'white', borderRadius: 6, fontSize: 12 }}
                onClick={() => navigate('/admin')}
              >
                {t('goToAdmin')}
              </button>
            </div>
          </div>
        )}

        <div className="mt-6">
          <div className="card">
            <div className="card-title">{t('rbacTitle')}</div>
            <div className="alert alert-warning" style={{ marginBottom: 0 }}>
              {t('rbacCurrentRole', { role: user.role })}
            </div>
            <div className="mt-4">
              {(['guest', 'user', 'premium', 'manager', 'admin'] as const).map((role) => (
                <div key={role} className="info-row">
                  <RoleBadge role={role} />
                  <span style={{ fontSize: 12, color: hasRole(role) ? '#16a34a' : '#94a3b8' }}>
                    {hasRole(role) ? t('accessible') : t('notAccessible')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function AccessFeature({ label, desc, allowed, allowed_label, blocked_label }: {
  label: string; desc: string; allowed: boolean; allowed_label: string; blocked_label: string
}) {
  return (
    <div className="info-row">
      <div>
        <div style={{ fontSize: 13, fontWeight: 500, color: allowed ? '#0f172a' : '#94a3b8' }}>{label}</div>
        <div style={{ fontSize: 11, color: '#94a3b8' }}>{desc}</div>
      </div>
      <span style={{
        fontSize: 11, fontWeight: 600,
        color: allowed ? '#16a34a' : '#ef4444',
        background: allowed ? '#f0fdf4' : '#fef2f2',
        padding: '2px 8px', borderRadius: 999,
        border: `1px solid ${allowed ? '#bbf7d0' : '#fecaca'}`,
      }}>
        {allowed ? allowed_label : blocked_label}
      </span>
    </div>
  )
}
