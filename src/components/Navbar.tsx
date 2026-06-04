import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../core/useAuth'

export function Navbar() {
  const { user, logout, hasRole } = useAuth()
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
        <NavLink
          to="/dashboard"
          className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}
        >
          대시보드
        </NavLink>
        {hasRole('admin') && (
          <NavLink
            to="/admin"
            className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}
          >
            관리자
          </NavLink>
        )}
      </div>

      <div className="navbar-user">
        {user && (
          <div className="navbar-user-info">
            <div className="navbar-user-name">{user.name ?? user.email}</div>
            <div className="navbar-user-email">{user.email}</div>
          </div>
        )}
        <div className="navbar-avatar">{avatarLetter}</div>
        <button className="btn btn-ghost" onClick={handleLogout} style={{ color: '#94a3b8', fontSize: 13 }}>
          로그아웃
        </button>
      </div>
    </nav>
  )
}
