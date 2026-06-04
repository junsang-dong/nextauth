import { useNavigate } from 'react-router-dom'
import { useAuth } from '../core/useAuth'
import { Navbar } from '../components/Navbar'
import { RoleBadge } from '../components/RoleBadge'

export default function DashboardPage() {
  const { user, hasRole } = useAuth()
  const navigate = useNavigate()

  if (!user) return null

  const createdAt = new Date(user.createdAt).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="layout">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title">대시보드</h1>
          <p className="page-subtitle">
            안녕하세요, {user.name ?? user.email}님! NextAuth에 오신 것을 환영합니다.
          </p>
        </div>

        <div className="card-grid">
          <div className="card">
            <div className="card-title">내 계정 정보</div>
            <div className="info-row">
              <span className="info-label">이름</span>
              <span className="info-value">{user.name ?? '—'}</span>
            </div>
            <div className="info-row">
              <span className="info-label">이메일</span>
              <span className="info-value font-mono" style={{ fontSize: 12 }}>{user.email}</span>
            </div>
            <div className="info-row">
              <span className="info-label">역할</span>
              <RoleBadge role={user.role} />
            </div>
            <div className="info-row">
              <span className="info-label">Provider</span>
              <span className={`provider-badge ${user.provider}`}>{user.provider}</span>
            </div>
            <div className="info-row">
              <span className="info-label">가입일</span>
              <span className="info-value">{createdAt}</span>
            </div>
            <div className="info-row">
              <span className="info-label">사용자 ID</span>
              <span className="info-value font-mono text-muted" style={{ fontSize: 11 }}>{user.id}</span>
            </div>
          </div>

          <div className="card">
            <div className="card-title">접근 가능한 기능</div>
            <AccessFeature
              label="일반 기능"
              description="대시보드, 프로필 조회"
              allowed={hasRole('user')}
            />
            <AccessFeature
              label="프리미엄 기능"
              description="고급 분석, 무제한 사용"
              allowed={hasRole('premium')}
            />
            <AccessFeature
              label="매니저 기능"
              description="팀 관리, 리포트 생성"
              allowed={hasRole('manager')}
            />
            <AccessFeature
              label="관리자 패널"
              description="사용자 관리, 시스템 설정"
              allowed={hasRole('admin')}
            />
          </div>
        </div>

        {hasRole('admin') && (
          <div className="mt-6">
            <div className="alert alert-info">
              <span>관리자 계정으로 로그인되었습니다.</span>
              <button
                className="btn"
                style={{ marginLeft: 'auto', padding: '4px 12px', background: '#2563eb', color: 'white', borderRadius: 6, fontSize: 12 }}
                onClick={() => navigate('/admin')}
              >
                관리자 패널 →
              </button>
            </div>
          </div>
        )}

        <div className="mt-6">
          <div className="card">
            <div className="card-title">RBAC 권한 계층</div>
            <div className="alert alert-warning" style={{ marginBottom: 0 }}>
              현재 역할: <strong>{user.role}</strong> — 아래 항목까지 접근 가능합니다.
            </div>
            <div className="mt-4">
              {(['guest', 'user', 'premium', 'manager', 'admin'] as const).map((role) => (
                <div key={role} className="info-row">
                  <RoleBadge role={role} />
                  <span style={{ fontSize: 12, color: hasRole(role) ? '#16a34a' : '#94a3b8' }}>
                    {hasRole(role) ? '✓ 접근 가능' : '✗ 접근 불가'}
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

function AccessFeature({
  label,
  description,
  allowed,
}: {
  label: string
  description: string
  allowed: boolean
}) {
  return (
    <div className="info-row">
      <div>
        <div style={{ fontSize: 13, fontWeight: 500, color: allowed ? '#0f172a' : '#94a3b8' }}>
          {label}
        </div>
        <div style={{ fontSize: 11, color: '#94a3b8' }}>{description}</div>
      </div>
      <span
        style={{
          fontSize: 11,
          fontWeight: 600,
          color: allowed ? '#16a34a' : '#ef4444',
          background: allowed ? '#f0fdf4' : '#fef2f2',
          padding: '2px 8px',
          borderRadius: 999,
          border: `1px solid ${allowed ? '#bbf7d0' : '#fecaca'}`,
        }}
      >
        {allowed ? '허용' : '차단'}
      </span>
    </div>
  )
}
