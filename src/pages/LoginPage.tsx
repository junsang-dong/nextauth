import { FormEvent, useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../core/useAuth'

type AuthMode = 'login' | 'register'

interface ProviderMeta {
  key: string
  label: string
  description: string
  color: string
  icon: string
}

const PROVIDER_META: ProviderMeta[] = [
  {
    key: 'neon',
    label: 'Vercel + Neon',
    description: 'JWT · PostgreSQL',
    color: '#00e5bf',
    icon: '⬡',
  },
  {
    key: 'supabase',
    label: 'Supabase',
    description: 'OAuth · Magic Link',
    color: '#3fcf8e',
    icon: '⚡',
  },
  {
    key: 'local',
    label: 'LocalStorage',
    description: '테스트 전용',
    color: '#94a3b8',
    icon: '💾',
  },
]

export default function LoginPage() {
  const { login, register, loginWithOAuth, isAuthenticated, activeProvider } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const [selectedProvider, setSelectedProvider] = useState<string>(activeProvider)
  const [mode, setMode] = useState<AuthMode>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const oauthError = searchParams.get('error')
    if (oauthError === 'google_auth_failed') setError('Google 로그인에 실패했습니다. 다시 시도해주세요.')
    if (oauthError === 'invalid_state') setError('보안 인증에 실패했습니다. 다시 시도해주세요.')
  }, [searchParams])

  if (isAuthenticated) {
    navigate('/dashboard', { replace: true })
    return null
  }

  const resetForm = () => {
    setName(''); setEmail(''); setPassword(''); setConfirmPassword('')
    setError(''); setSuccessMsg('')
  }

  const switchMode = (next: AuthMode) => { setMode(next); resetForm() }
  const switchProvider = (key: string) => { setSelectedProvider(key); resetForm(); setMode('login') }

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    try {
      await login({ email, password }, selectedProvider)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : '로그인에 실패했습니다.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault()
    setError(''); setSuccessMsg('')
    if (password !== confirmPassword) { setError('비밀번호가 일치하지 않습니다.'); return }
    if (password.length < 6) { setError('비밀번호는 6자 이상이어야 합니다.'); return }
    setIsLoading(true)
    try {
      if (!register) throw new Error('현재 Provider는 회원가입을 지원하지 않습니다.')
      const result = await register({ email, password, name: name || undefined })
      setSuccessMsg(result.message)
      const savedEmail = email
      resetForm()
      setEmail(savedEmail)
      setMode('login')
    } catch (err) {
      setError(err instanceof Error ? err.message : '회원가입에 실패했습니다.')
    } finally {
      setIsLoading(false)
    }
  }

  const fillAccount = (e: string, p: string) => {
    setEmail(e); setPassword(p); setError('')
  }

  const currentMeta = PROVIDER_META.find((m) => m.key === selectedProvider)
  const handleGoogleLogin = async () => {
    setError('')
    setIsLoading(true)
    try {
      if (!loginWithOAuth) throw new Error('소셜 로그인을 지원하지 않습니다.')
      await loginWithOAuth('google')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google 로그인에 실패했습니다.')
      setIsLoading(false)
    }
  }

  const isLocal = selectedProvider === 'local'

  return (
    <div className="login-page">
      <div className="login-card">
        {/* Logo */}
        <div className="login-logo">
          <div className="login-logo-title">Next<span>Auth</span></div>
          <div className="login-logo-subtitle">Build Authentication in Minutes</div>
        </div>

        {/* Provider Selector */}
        <div className="provider-selector-label">로그인 방법 선택</div>
        <div className="provider-selector">
          {PROVIDER_META.filter((m) => {
            if (m.key === 'local') return import.meta.env.VITE_AUTH_PROVIDER === 'local'
            if (m.key === 'supabase') return !!(import.meta.env.VITE_SUPABASE_URL)
            return true
          }).map((meta) => (
            <button
              key={meta.key}
              type="button"
              className={`provider-option ${selectedProvider === meta.key ? 'selected' : ''}`}
              onClick={() => switchProvider(meta.key)}
              style={{ '--provider-color': meta.color } as React.CSSProperties}
            >
              <span className="provider-option-icon">{meta.icon}</span>
              <span className="provider-option-label">{meta.label}</span>
              <span className="provider-option-desc">{meta.description}</span>
            </button>
          ))}
        </div>

        {/* Auth Tabs */}
        {!isLocal && (
          <div className="auth-tabs">
            <button className={`auth-tab ${mode === 'login' ? 'active' : ''}`} onClick={() => switchMode('login')} type="button">
              로그인
            </button>
            <button className={`auth-tab ${mode === 'register' ? 'active' : ''}`} onClick={() => switchMode('register')} type="button">
              회원가입
            </button>
          </div>
        )}

        {/* Messages */}
        {error && <div className="error-message">{error}</div>}
        {successMsg && <div className="success-message">{successMsg}</div>}

        {/* Login Form */}
        {mode === 'login' && (
          <>
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label className="form-label" htmlFor="email">이메일</label>
                <input id="email" type="email" className="form-input" placeholder="이메일을 입력하세요"
                  value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="password">비밀번호</label>
                <input id="password" type="password" className="form-input" placeholder="비밀번호를 입력하세요"
                  value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
              </div>
              <button type="submit" className="btn btn-primary" disabled={isLoading}
                style={{ '--btn-color': currentMeta?.color } as React.CSSProperties}>
                {isLoading ? '로그인 중...' : '로그인'}
              </button>
            </form>

            {!isLocal && (
              <>
                <div className="oauth-divider"><span>또는</span></div>
                <button
                  type="button"
                  className="btn btn-google"
                  onClick={handleGoogleLogin}
                  disabled={isLoading}
                >
                  <GoogleIcon />
                  Google로 로그인
                </button>
              </>
            )}
          </>
        )}

        {/* Register Form */}
        {mode === 'register' && (
          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label className="form-label" htmlFor="name">
                이름 <span style={{ color: '#94a3b8', fontWeight: 400 }}>(선택)</span>
              </label>
              <input id="name" type="text" className="form-input" placeholder="이름을 입력하세요"
                value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="reg-email">이메일</label>
              <input id="reg-email" type="email" className="form-input" placeholder="이메일을 입력하세요"
                value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="reg-password">비밀번호</label>
              <input id="reg-password" type="password" className="form-input" placeholder="6자 이상 입력하세요"
                value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="new-password" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="confirm-password">비밀번호 확인</label>
              <input id="confirm-password" type="password"
                className={`form-input ${confirmPassword && password !== confirmPassword ? 'input-error' : ''}`}
                placeholder="비밀번호를 다시 입력하세요"
                value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                required autoComplete="new-password" />
              {confirmPassword && password !== confirmPassword && (
                <p className="input-hint-error">비밀번호가 일치하지 않습니다.</p>
              )}
            </div>
            <button type="submit" className="btn btn-primary" disabled={isLoading}>
              {isLoading ? '가입 중...' : '회원가입'}
            </button>
          </form>
        )}

        {/* LocalStorage 테스트 계정 */}
        {isLocal && (
          <div className="test-accounts">
            <div className="test-accounts-title">테스트 계정 (클릭하여 자동 입력)</div>
            <div className="test-account-item" style={{ cursor: 'pointer' }} onClick={() => fillAccount('admin@test.com', 'admin')}>
              <span className="test-account-email">admin@test.com</span>
              <span className="test-account-pass">admin</span>
            </div>
            <div className="test-account-item" style={{ cursor: 'pointer' }} onClick={() => fillAccount('user@test.com', 'user')}>
              <span className="test-account-email">user@test.com</span>
              <span className="test-account-pass">user</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
      <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
    </svg>
  )
}
