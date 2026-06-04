import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from './useAuth'
import { UserRole } from './types'
import { useI18n } from '../i18n/useI18n'

interface AuthGuardProps {
  requiredRole?: UserRole
  fallback?: React.ReactNode
  children: React.ReactNode
}

export function AuthGuard({ requiredRole = 'user', fallback, children }: AuthGuardProps) {
  const { isLoading, isAuthenticated, hasRole } = useAuth()
  const { t } = useI18n()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/login', { replace: true })
    }
  }, [isLoading, isAuthenticated, navigate])

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p>{t('loading')}</p>
      </div>
    )
  }

  if (!isAuthenticated) return null

  if (!hasRole(requiredRole)) {
    return fallback ? (
      <>{fallback}</>
    ) : (
      <div className="access-denied">
        <h2>{t('accessDenied')}</h2>
        <p>{t('accessDeniedMsg')}</p>
        <button onClick={() => navigate('/dashboard')}>{t('backToDashboard')}</button>
      </div>
    )
  }

  return <>{children}</>
}
