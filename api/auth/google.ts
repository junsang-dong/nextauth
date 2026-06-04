import type { VercelRequest, VercelResponse } from '@vercel/node'
import { randomBytes } from 'crypto'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const state = randomBytes(16).toString('hex')

  const params = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID!,
    redirect_uri: `${process.env.NEXTAUTH_URL}/api/auth/callback/google`,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    access_type: 'offline',
    prompt: 'select_account',
  })

  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : ''
  res.setHeader(
    'Set-Cookie',
    `oauth_state=${state}; HttpOnly; Path=/; Max-Age=600; SameSite=Lax${secure}`
  )

  return res.redirect(307, `https://accounts.google.com/o/oauth2/v2/auth?${params}`)
}
