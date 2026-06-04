import type { VercelRequest, VercelResponse } from '@vercel/node'
import { neon } from '@neondatabase/serverless'
import bcrypt from 'bcryptjs'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { email, password, name } = req.body as {
    email?: string
    password?: string
    name?: string
  }

  if (!email || !password) {
    return res.status(400).json({ message: '이메일과 비밀번호를 입력해주세요.' })
  }

  if (password.length < 6) {
    return res.status(400).json({ message: '비밀번호는 6자 이상이어야 합니다.' })
  }

  try {
    const sql = neon(process.env.DATABASE_URL!)

    const existing = await sql`SELECT id FROM users WHERE email = ${email} LIMIT 1`
    if (existing.length > 0) {
      return res.status(409).json({ message: '이미 사용 중인 이메일입니다.' })
    }

    const passwordHash = await bcrypt.hash(password, 12)

    const [user] = await sql`
      INSERT INTO users (email, password_hash, name, role)
      VALUES (${email}, ${passwordHash}, ${name ?? null}, 'user')
      RETURNING id, email, name, role, created_at
    `

    return res.status(201).json({
      message: '회원가입이 완료되었습니다.',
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
    console.error('[register]', err)
    return res.status(500).json({ message: '서버 오류가 발생했습니다.' })
  }
}
