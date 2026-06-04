import { IAuthProvider, LoginCredentials, User } from '../core/types'

const STORAGE_KEY = 'nextauth_user'

const TEST_ACCOUNTS: Array<{ email: string; password: string; user: User }> = [
  {
    email: 'admin@test.com',
    password: 'admin',
    user: {
      id: 'user_admin',
      email: 'admin@test.com',
      name: '관리자',
      role: 'admin',
      provider: 'local',
      createdAt: new Date().toISOString(),
    },
  },
  {
    email: 'user@test.com',
    password: 'user',
    user: {
      id: 'user_001',
      email: 'user@test.com',
      name: '일반 유저',
      role: 'user',
      provider: 'local',
      createdAt: new Date().toISOString(),
    },
  },
]

export class LocalAuthProvider implements IAuthProvider {
  async login(credentials: LoginCredentials): Promise<User> {
    const account = TEST_ACCOUNTS.find(
      (a) => a.email === credentials.email && a.password === credentials.password
    )
    if (!account) {
      throw new Error('이메일 또는 비밀번호가 올바르지 않습니다.')
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(account.user))
    return account.user
  }

  async logout(): Promise<void> {
    localStorage.removeItem(STORAGE_KEY)
  }

  async getUser(): Promise<User | null> {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return null
    try {
      return JSON.parse(stored) as User
    } catch {
      return null
    }
  }
}
