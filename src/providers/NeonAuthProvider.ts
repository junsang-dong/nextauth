import { IAuthProvider, LoginCredentials, OAuthProviderType, RegisterCredentials, User } from '../core/types'

export class NeonAuthProvider implements IAuthProvider {
  async login(credentials: LoginCredentials): Promise<User> {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(credentials),
    })
    if (!res.ok) {
      const err = await res.json() as { message?: string }
      throw new Error(err.message ?? '로그인에 실패했습니다.')
    }
    const data = await res.json() as { user: User }
    return data.user
  }

  async logout(): Promise<void> {
    await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    })
  }

  async getUser(): Promise<User | null> {
    const res = await fetch('/api/auth/me', {
      credentials: 'include',
    })
    if (!res.ok) return null
    const data = await res.json() as { user: User | null }
    return data.user
  }

  async register(credentials: RegisterCredentials): Promise<{ message: string }> {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    })
    const data = await res.json() as { message?: string }
    if (!res.ok) throw new Error(data.message ?? '회원가입에 실패했습니다.')
    return { message: data.message ?? '회원가입이 완료되었습니다.' }
  }

  async loginWithOAuth(provider: OAuthProviderType): Promise<void> {
    window.location.href = `/api/auth/${provider}`
  }

  async refreshToken(): Promise<void> {
    await fetch('/api/auth/refresh', {
      method: 'POST',
      credentials: 'include',
    })
  }
}
