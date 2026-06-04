import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../core/useAuth'
import { useI18n } from '../i18n/useI18n'
import { Lang } from '../i18n/translations'

const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ko', label: 'KO' },
  { code: 'ja', label: 'JA' },
  { code: 'zh', label: 'ZH' },
]

export function Navbar() {
  const { user, logout, hasRole } = useAuth()
  const { t, lang, setLang } = useI18n()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const avatarLetter = user?.name?.charAt(0).toUpperCase() ?? user?.email.charAt(0).toUpperCase() ?? '?'

  return (
    <nav className="navbar">
      <a href="/dashboard" className="navbar-brand">
        Next<span>Auth</span>
      </a>

      <div className="navbar-nav">
        <NavLink to="/dashboard" className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>
          {t('navDashboard')}
        </NavLink>
        {hasRole('admin') && (
          <NavLink to="/admin" className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>
            {t('navAdmin')}
          </NavLink>
        )}
      </div>

      <div className="navbar-user">
        {/* Language Switcher */}
        <div className="lang-switcher">
          {LANGS.map(({ code, label }) => (
            <button
              key={code}
              className={`lang-btn ${lang === code ? 'active' : ''}`}
              onClick={() => setLang(code)}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>

        {user && (
          <div className="navbar-user-info">
            <div className="navbar-user-name">{user.name ?? user.email}</div>
            <div className="navbar-user-email">{user.email}</div>
          </div>
        )}
        <div className="navbar-avatar">{avatarLetter}</div>
        <button className="btn btn-ghost" onClick={handleLogout} style={{ color: '#94a3b8', fontSize: 13 }}>
          {t('navLogout')}
        </button>
      </div>
    </nav>
  )
}
