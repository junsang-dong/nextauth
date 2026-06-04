import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from './useAuth'
import { UserRole } from './types'

interface AuthGuardProps {
  requiredRole?: UserRole
  fallback?: React.ReactNode
  children: React.ReactNode
}

export function AuthGuard({ requiredRole = 'user', fallback, children }: AuthGuardProps) {
  const { isLoading, isAuthenticated, hasRole } = useAuth()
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
        <p>로딩 중...</p>
      </div>
    )
  }

  if (!isAuthenticated) return null

  if (!hasRole(requiredRole)) {
    return fallback ? (
      <>{fallback}</>
    ) : (
      <div className="access-denied">
        <h2>접근 권한 없음</h2>
        <p>이 페이지에 접근할 권한이 없습니다.</p>
        <button onClick={() => navigate('/dashboard')}>대시보드로 이동</button>
      </div>
    )
  }

  return <>{children}</>
}
