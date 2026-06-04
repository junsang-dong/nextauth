import type { VercelRequest, VercelResponse } from '@vercel/node'
import { neon } from '@neondatabase/serverless'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { email, password } = req.body as { email?: string; password?: string }

  if (!email || !password) {
    return res.status(400).json({ message: '이메일과 비밀번호를 입력해주세요.' })
  }

  try {
    const sql = neon(process.env.DATABASE_URL!)

    const [user] = await sql`
      SELECT id, email, password_hash, name, role, created_at
      FROM users
      WHERE email = ${email}
      LIMIT 1
    `

    if (!user || !(await bcrypt.compare(password, user.password_hash as string))) {
      return res.status(401).json({ message: '이메일 또는 비밀번호가 올바르지 않습니다.' })
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET!,
      { expiresIn: '1h' }
    )

    const secure = process.env.NODE_ENV === 'production' ? '; Secure' : ''
    res.setHeader(
      'Set-Cookie',
      `auth_token=${token}; HttpOnly; Path=/; SameSite=Strict; Max-Age=3600${secure}`
    )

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
    console.error('[login]', err)
    return res.status(500).json({ message: '서버 오류가 발생했습니다.' })
  }
}
