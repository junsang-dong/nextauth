import { createClient, SupabaseClient } from '@supabase/supabase-js'
import { IAuthProvider, LoginCredentials, OAuthProviderType, RegisterCredentials, User } from '../core/types'

function toUser(sbUser: NonNullable<Awaited<ReturnType<SupabaseClient['auth']['getUser']>>['data']['user']>): User {
  const meta = sbUser.user_metadata ?? {}
  return {
    id: sbUser.id,
    email: sbUser.email ?? '',
    name: (meta.name as string | undefined) ?? (meta.full_name as string | undefined),
    avatar: (meta.avatar_url as string | undefined),
    role: (meta.role as User['role']) ?? 'user',
    provider: 'supabase',
    createdAt: sbUser.created_at,
  }
}

export class SupabaseAuthProvider implements IAuthProvider {
  private supabase: SupabaseClient

  constructor() {
    this.supabase = createClient(
      import.meta.env.VITE_SUPABASE_URL as string,
      (import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY) as string
    )
  }

  async login(credentials: LoginCredentials): Promise<User> {
    const { data, error } = await this.supabase.auth.signInWithPassword({
      email: credentials.email,
      password: credentials.password,
    })
    if (error) {
      if (error.message === 'Invalid login credentials') {
        throw new Error('이메일 또는 비밀번호가 올바르지 않습니다. 회원가입 후 이메일 인증을 완료했는지 확인하세요.')
      }
      if (error.message === 'Email not confirmed') {
        throw new Error('이메일 인증이 완료되지 않았습니다. 받은 편지함을 확인해주세요.')
      }
      throw new Error(error.message)
    }
    if (!data.user) throw new Error('로그인에 실패했습니다.')
    return toUser(data.user)
  }

  async logout(): Promise<void> {
    await this.supabase.auth.signOut()
  }

  async getUser(): Promise<User | null> {
    // getSession()은 URL hash/code 자동 처리 → OAuth 리다이렉트 복귀 시에도 세션 복원됨
    const { data: { session } } = await this.supabase.auth.getSession()
    if (!session?.user) return null
    return toUser(session.user)
  }

  async loginWithOAuth(provider: OAuthProviderType): Promise<void> {
    await this.supabase.auth.signInWithOAuth({
      provider: provider as Parameters<typeof this.supabase.auth.signInWithOAuth>[0]['provider'],
      options: { redirectTo: `${window.location.origin}/dashboard` },
    })
  }

  async register(credentials: RegisterCredentials): Promise<{ message: string }> {
    const { data, error } = await this.supabase.auth.signUp({
      email: credentials.email,
      password: credentials.password,
      options: {
        data: { name: credentials.name ?? '', role: 'user' },
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    })
    if (error) throw new Error(error.message)
    // Supabase는 이미 가입된 이메일도 에러 없이 user: null을 반환 (보안상 이메일 열거 방지)
    if (!data.user) {
      throw new Error('이미 사용 중인 이메일이거나, 이메일 형식을 확인해주세요.')
    }
    if (data.session) {
      return { message: '회원가입이 완료되었습니다!' }
    }
    return { message: '회원가입이 완료되었습니다. 이메일 인증 후 로그인하세요.' }
  }

  async refreshToken(): Promise<void> {
    await this.supabase.auth.refreshSession()
  }
}
