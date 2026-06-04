import { Navbar } from '../components/Navbar'
import { RoleBadge } from '../components/RoleBadge'
import { User, UserRole } from '../core/types'

const MOCK_USERS: User[] = [
  {
    id: 'user_admin',
    email: 'admin@test.com',
    name: '관리자',
    role: 'admin',
    provider: 'local',
    createdAt: new Date(Date.now() - 86400000 * 30).toISOString(),
  },
  {
    id: 'user_001',
    email: 'user@test.com',
    name: '일반 유저',
    role: 'user',
    provider: 'local',
    createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
  },
  {
    id: 'user_002',
    email: 'premium@test.com',
    name: '프리미엄 유저',
    role: 'premium',
    provider: 'local',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: 'user_003',
    email: 'manager@test.com',
    name: '매니저',
    role: 'manager',
    provider: 'neon',
    createdAt: new Date(Date.now() - 86400000 * 14).toISOString(),
  },
]

const ROLE_ORDER: UserRole[] = ['guest', 'user', 'premium', 'manager', 'admin']

const roleCounts = MOCK_USERS.reduce<Record<string, number>>((acc, u) => {
  acc[u.role] = (acc[u.role] ?? 0) + 1
  return acc
}, {})

export default function AdminPage() {
  return (
    <div className="layout">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title">관리자 패널</h1>
          <p className="page-subtitle">사용자 관리 및 시스템 현황 (LocalStorage 모드 — 목업 데이터)</p>
        </div>

        <div className="alert alert-warning">
          현재 LocalStorage Provider를 사용 중입니다. 실제 사용자 데이터는 Neon/Supabase Provider에서 확인하세요.
        </div>

        <div className="card-grid" style={{ marginBottom: 24 }}>
          <div className="stat-card">
            <div className="stat-card-label">전체 사용자</div>
            <div className="stat-card-value">{MOCK_USERS.length}</div>
            <div className="stat-card-sub">목업 데이터</div>
          </div>
          {ROLE_ORDER.filter((r) => r !== 'guest').map((role) => (
            <div key={role} className="stat-card">
              <div className="stat-card-label"><RoleBadge role={role} /></div>
              <div className="stat-card-value">{roleCounts[role] ?? 0}</div>
              <div className="stat-card-sub">{role} 역할 사용자</div>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-title">사용자 목록</div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>이름</th>
                  <th>이메일</th>
                  <th>역할</th>
                  <th>Provider</th>
                  <th>가입일</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_USERS.map((u) => (
                  <tr key={u.id}>
                    <td style={{ fontWeight: 500 }}>{u.name ?? '—'}</td>
                    <td className="font-mono" style={{ fontSize: 12 }}>{u.email}</td>
                    <td><RoleBadge role={u.role} /></td>
                    <td>
                      <span className={`provider-badge ${u.provider}`}>{u.provider}</span>
                    </td>
                    <td className="text-muted">
                      {new Date(u.createdAt).toLocaleDateString('ko-KR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card mt-6">
          <div className="card-title">RBAC 설정 현황</div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>라우트</th>
                  <th>최소 역할</th>
                  <th>설명</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-mono">/</td>
                  <td><RoleBadge role="guest" /></td>
                  <td className="text-muted">공개 (자동 리다이렉트)</td>
                </tr>
                <tr>
                  <td className="font-mono">/login</td>
                  <td><RoleBadge role="guest" /></td>
                  <td className="text-muted">공개 (비로그인 상태에서만)</td>
                </tr>
                <tr>
                  <td className="font-mono">/dashboard</td>
                  <td><RoleBadge role="user" /></td>
                  <td className="text-muted">로그인 필요</td>
                </tr>
                <tr>
                  <td className="font-mono">/premium</td>
                  <td><RoleBadge role="premium" /></td>
                  <td className="text-muted">프리미엄 이상</td>
                </tr>
                <tr>
                  <td className="font-mono">/manager</td>
                  <td><RoleBadge role="manager" /></td>
                  <td className="text-muted">매니저 이상</td>
                </tr>
                <tr>
                  <td className="font-mono">/admin</td>
                  <td><RoleBadge role="admin" /></td>
                  <td className="text-muted">관리자 전용</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
