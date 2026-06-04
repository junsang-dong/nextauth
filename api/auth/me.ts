import type { VercelRequest, VercelResponse } from '@vercel/node'
import { neon } from '@neondatabase/serverless'
import jwt from 'jsonwebtoken'

interface JwtPayload {
  userId: string
  email: string
  role: string
}

function parseToken(req: VercelRequest): JwtPayload | null {
  const cookie = req.headers.cookie ?? ''
  const match = cookie.match(/auth_token=([^;]+)/)
  if (!match) return null

  try {
    return jwt.verify(match[1], process.env.JWT_SECRET!) as JwtPayload
  } catch {
    return null
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const payload = parseToken(req)
  if (!payload) {
    return res.status(401).json({ user: null })
  }

  try {
    const sql = neon(process.env.DATABASE_URL!)

    const [user] = await sql`
      SELECT id, email, name, role, created_at
      FROM users
      WHERE id = ${payload.userId}
      LIMIT 1
    `

    if (!user) {
      return res.status(401).json({ user: null })
    }

    return res.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        provider: 'neon',
        createdAt: user.created_at,
      },
    })
  } catch (err) {
    console.error('[me]', err)
    return res.status(500).json({ message: '서버 오류가 발생했습니다.' })
  }
}
