import type { VercelRequest, VercelResponse } from '@vercel/node'
import { neon } from '@neondatabase/serverless'
import jwt from 'jsonwebtoken'

function parseCookies(cookieStr: string): Record<string, string> {
  return Object.fromEntries(
    cookieStr.split(';').map((c) => {
      const [k, ...v] = c.trim().split('=')
      return [k.trim(), v.join('=')]
    })
  )
}

interface GoogleTokenResponse {
  access_token: string
  error?: string
}

interface GoogleUserInfo {
  sub: string
  email: string
  name: string
  picture: string
  email_verified: boolean
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { code, state, error } = req.query as Record<string, string>

  if (error) {
    return res.redirect(302, '/login?error=google_auth_failed')
  }

  const cookies = parseCookies(req.headers.cookie ?? '')
  if (!code || !state || state !== cookies.oauth_state) {
    return res.redirect(302, '/login?error=invalid_state')
  }

  try {
    // Authorization Code → Access Token 교환
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        redirect_uri: `${process.env.NEXTAUTH_URL}/api/auth/callback/google`,
        grant_type: 'authorization_code',
      }),
    })

    const tokenData = await tokenRes.json() as GoogleTokenResponse
    if (tokenData.error || !tokenData.access_token) {
      console.error('[google-callback] token error:', tokenData)
      return res.redirect(302, '/login?error=google_auth_failed')
    }

    // Google 사용자 정보 조회
    const userRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    })
    const googleUser = await userRes.json() as GoogleUserInfo

    if (!googleUser.email) {
      return res.redirect(302, '/login?error=google_auth_failed')
    }

    // Neon DB에서 기존 유저 조회 또는 신규 생성
    const sql = neon(process.env.DATABASE_URL!)
    let [user] = await sql`SELECT * FROM users WHERE email = ${googleUser.email} LIMIT 1`

    if (!user) {
      ;[user] = await sql`
        INSERT INTO users (email, password_hash, name, role)
        VALUES (${googleUser.email}, 'GOOGLE_OAUTH', ${googleUser.name ?? ''}, 'user')
        RETURNING *
      `
    }

    // JWT 발급
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET!,
      { expiresIn: '1h' }
    )

    const secure = process.env.NODE_ENV === 'production' ? '; Secure' : ''
    res.setHeader('Set-Cookie', [
      `auth_token=${token}; HttpOnly; Path=/; SameSite=Strict; Max-Age=3600${secure}`,
      'oauth_state=; HttpOnly; Path=/; Max-Age=0',
    ])

    return res.redirect(302, '/dashboard')
  } catch (err) {
    console.error('[google-callback]', err)
    return res.redirect(302, '/login?error=google_auth_failed')
  }
}
