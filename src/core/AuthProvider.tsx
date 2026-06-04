import { createContext, useEffect, useState } from 'react'
import {
  AuthContextValue,
  IAuthProvider,
  LoginCredentials,
  OAuthProviderType,
  RegisterCredentials,
  User,
  UserRole,
} from './types'
import { canAccessRoute } from '../rbac/permissions'
import { roleHasPermission } from '../rbac/roles'

export const AuthContext = createContext<AuthContextValue | null>(null)

const ACTIVE_PROVIDER_KEY = 'nextauth_active_provider'

interface AuthProviderProps {
  providers: Record<string, IAuthProvider>
  defaultProvider?: string
  children: React.ReactNode
}

export function AuthProvider({ providers, defaultProvider, children }: AuthProviderProps) {
  const firstKey = Object.keys(providers)[0]
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [activeProvider, setActiveProvider] = useState<string>(
    () => localStorage.getItem(ACTIVE_PROVIDER_KEY) ?? defaultProvider ?? firstKey
  )

  useEffect(() => {
    const key = localStorage.getItem(ACTIVE_PROVIDER_KEY) ?? defaultProvider ?? firstKey
    const provider = providers[key]
    if (!provider) { setIsLoading(false); return }

    provider.getUser()
      .then((u) => setUser(u))
      .catch(() => setUser(null))
      .finally(() => setIsLoading(false))
  }, [])  // eslint-disable-line react-hooks/exhaustive-deps

  const login = async (credentials: LoginCredentials, providerKey?: string) => {
    const key = providerKey ?? activeProvider
    const provider = providers[key]
    if (!provider) throw new Error(`Provider '${key}'를 찾을 수 없습니다.`)
    const u = await provider.login(credentials)
    localStorage.setItem(ACTIVE_PROVIDER_KEY, key)
    setActiveProvider(key)
    setUser(u)
  }

  const logout = async () => {
    const provider = providers[activeProvider]
    if (provider) await provider.logout()
    localStorage.removeItem(ACTIVE_PROVIDER_KEY)
    setUser(null)
  }

  const register = async (credentials: RegisterCredentials): Promise<{ message: string }> => {
    const provider = providers[activeProvider]
    if (!provider?.register) throw new Error('현재 Provider는 회원가입을 지원하지 않습니다.')
    return provider.register(credentials)
  }

  const loginWithOAuth = async (oauthProvider: OAuthProviderType): Promise<void> => {
    const provider = providers[activeProvider]
    if (!provider?.loginWithOAuth) throw new Error('현재 Provider는 소셜 로그인을 지원하지 않습니다.')
    await provider.loginWithOAuth(oauthProvider)
  }

  const hasRole = (role: UserRole): boolean => {
    if (!user) return false
    return roleHasPermission(user.role, role)
  }

  const canAccess = (path: string): boolean => {
    return canAccessRoute(user?.role ?? 'guest', path)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        activeProvider,
        login,
        logout,
        register,
        loginWithOAuth,
        hasRole,
        canAccess,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
