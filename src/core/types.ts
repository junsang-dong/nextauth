export type UserRole = 'guest' | 'user' | 'premium' | 'manager' | 'admin'
export type AuthProviderType = 'local' | 'neon' | 'supabase' | 'google' | 'naver' | 'kakao'
export type OAuthProviderType = 'google' | 'naver' | 'kakao'

export interface User {
  id: string
  email: string
  name?: string
  avatar?: string
  role: UserRole
  provider: AuthProviderType
  createdAt: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterCredentials extends LoginCredentials {
  name?: string
}

export interface IAuthProvider {
  login(credentials: LoginCredentials): Promise<User>
  logout(): Promise<void>
  getUser(): Promise<User | null>
  register?(credentials: RegisterCredentials): Promise<{ message: string }>
  loginWithOAuth?(provider: OAuthProviderType): Promise<void>
  refreshToken?(): Promise<void>
}

export interface AuthContextValue {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  activeProvider: string
  login: (credentials: LoginCredentials, providerKey?: string) => Promise<void>
  logout: () => Promise<void>
  register?: (credentials: RegisterCredentials) => Promise<{ message: string }>
  loginWithOAuth?: (provider: OAuthProviderType) => Promise<void>
  hasRole: (role: UserRole) => boolean
  canAccess: (path: string) => boolean
}
