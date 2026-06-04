import { FormEvent, useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../core/useAuth'
import { useI18n } from '../i18n/useI18n'
import { Lang } from '../i18n/translations'

type AuthMode = 'login' | 'register'

interface ProviderMeta {
  key: string
  label: string
  descKey: 'providerNeonDesc' | 'providerSupabaseDesc' | 'providerLocalDesc'
  color: string
  icon: string
}

const PROVIDER_META: ProviderMeta[] = [
  { key: 'neon',     label: 'Vercel + Neon', descKey: 'providerNeonDesc',     color: '#00e5bf', icon: '⬡' },
  { key: 'supabase', label: 'Supabase',      descKey: 'providerSupabaseDesc', color: '#3fcf8e', icon: '⚡' },
  { key: 'local',    label: 'LocalStorage',  descKey: 'providerLocalDesc',    color: '#94a3b8', icon: '💾' },
]

const LANG_LABELS: Record<Lang, string> = { en: 'EN', ko: '한국어', ja: '日本語', zh: '中文' }
const LANGS: Lang[] = ['en', 'ko', 'ja', 'zh']

export default function LoginPage() {
  const { login, register, loginWithOAuth, isAuthenticated, activeProvider } = useAuth()
  const { t, lang, setLang } = useI18n()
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
    if (oauthError === 'google_auth_failed') setError('Google sign-in failed. Please try again.')
    if (oauthError === 'invalid_state')      setError('Security check failed. Please try again.')
  }, [searchParams])

  if (isAuthenticated) {
    navigate('/dashboard', { replace: true })
    return null
  }

  const resetForm = () => {
    setName(''); setEmail(''); setPassword(''); setConfirmPassword('')
    setError(''); setSuccessMsg('')
  }

  const switchMode     = (next: AuthMode) => { setMode(next); resetForm() }
  const switchProvider = (key: string)    => { setSelectedProvider(key); resetForm(); setMode('login') }

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    try {
      await login({ email, password }, selectedProvider)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault()
    setError(''); setSuccessMsg('')
    if (password !== confirmPassword) { setError(t('passwordMismatch')); return }
    if (password.length < 6)          { setError(t('passwordTooShort')); return }
    setIsLoading(true)
    try {
      if (!register) throw new Error('Registration not supported by this provider.')
      const result = await register({ email, password, name: name || undefined })
      setSuccessMsg(result.message)
      const savedEmail = email
      resetForm()
      setEmail(savedEmail)
      setMode('login')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-up failed.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    setError('')
    setIsLoading(true)
    try {
      if (!loginWithOAuth) throw new Error('Social login not supported.')
      await loginWithOAuth('google')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-in failed.')
      setIsLoading(false)
    }
  }

  const fillAccount = (e: string, p: string) => { setEmail(e); setPassword(p); setError('') }

  const isLocal = selectedProvider === 'local'
  const currentMeta = PROVIDER_META.find((m) => m.key === selectedProvider)

  return (
    <div className="login-page">
      <div className="login-card">
        {/* Logo */}
        <div className="login-logo">
          <div className="login-logo-title">Next<span>Auth</span></div>
          <div className="login-logo-subtitle">{t('loginSubtitle')}</div>
        </div>

        {/* Language switcher */}
        <div className="login-lang-switcher">
          {LANGS.map((code) => (
            <button
              key={code}
              type="button"
              className={`login-lang-btn ${lang === code ? 'active' : ''}`}
              onClick={() => setLang(code)}
            >
              {LANG_LABELS[code]}
            </button>
          ))}
        </div>

        {/* Provider Selector */}
        <div className="provider-selector-label">{t('selectProvider')}</div>
        <div className="provider-selector">
          {PROVIDER_META.filter((m) => {
            if (m.key === 'local')    return import.meta.env.VITE_AUTH_PROVIDER === 'local'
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
              <span className="provider-option-desc">{t(meta.descKey)}</span>
            </button>
          ))}
        </div>

        {/* Auth Tabs */}
        {!isLocal && (
          <div className="auth-tabs">
            <button className={`auth-tab ${mode === 'login' ? 'active' : ''}`} onClick={() => switchMode('login')} type="button">
              {t('signIn')}
            </button>
            <button className={`auth-tab ${mode === 'register' ? 'active' : ''}`} onClick={() => switchMode('register')} type="button">
              {t('signUp')}
            </button>
          </div>
        )}

        {/* Messages */}
        {error      && <div className="error-message">{error}</div>}
        {successMsg && <div className="success-message">{successMsg}</div>}

        {/* Login Form */}
        {mode === 'login' && (
          <>
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label className="form-label" htmlFor="email">{t('email')}</label>
                <input id="email" type="email" className="form-input" placeholder={t('emailPlaceholder')}
                  value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="password">{t('password')}</label>
                <input id="password" type="password" className="form-input" placeholder={t('passwordPlaceholder')}
                  value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
              </div>
              <button type="submit" className="btn btn-primary" disabled={isLoading}
                style={{ '--btn-color': currentMeta?.color } as React.CSSProperties}>
                {isLoading ? t('signingIn') : t('signIn')}
              </button>
            </form>

            {!isLocal && (
              <>
                <div className="oauth-divider"><span>{t('or')}</span></div>
                <button type="button" className="btn btn-google" onClick={handleGoogleLogin} disabled={isLoading}>
                  <GoogleIcon />
                  {t('googleSignIn')}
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
                {t('name')} <span style={{ color: '#94a3b8', fontWeight: 400 }}>{t('optional')}</span>
              </label>
              <input id="name" type="text" className="form-input" placeholder={t('emailPlaceholder').replace('email', 'name')}
                value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="reg-email">{t('email')}</label>
              <input id="reg-email" type="email" className="form-input" placeholder={t('emailPlaceholder')}
                value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="reg-password">{t('password')}</label>
              <input id="reg-password" type="password" className="form-input" placeholder={t('passwordPlaceholder')}
                value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="new-password" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="confirm-password">{t('confirmPassword')}</label>
              <input id="confirm-password" type="password"
                className={`form-input ${confirmPassword && password !== confirmPassword ? 'input-error' : ''}`}
                placeholder={t('confirmPasswordPlaceholder')}
                value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                required autoComplete="new-password" />
              {confirmPassword && password !== confirmPassword && (
                <p className="input-hint-error">{t('passwordMismatch')}</p>
              )}
            </div>
            <button type="submit" className="btn btn-primary" disabled={isLoading}>
              {isLoading ? t('signingUp') : t('signUp')}
            </button>
          </form>
        )}

        {/* LocalStorage test accounts */}
        {isLocal && (
          <div className="test-accounts">
            <div className="test-accounts-title">{t('testAccounts')}</div>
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

        {/* Footer */}
        <div className="login-footer">
          <a href="https://github.com/junsang-dong/nextauth" target="_blank" rel="noopener noreferrer" className="login-footer-link">
            <GitHubIcon />
            junsang-dong/nextauth
          </a>
          <a href="https://nextplatform.net/" target="_blank" rel="noopener noreferrer" className="login-footer-brand">
            NextPlatform
          </a>
        </div>
      </div>
    </div>
  )
}

function GitHubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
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
