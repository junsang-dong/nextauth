import type { VercelRequest, VercelResponse } from '@vercel/node'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  res.setHeader(
    'Set-Cookie',
    'auth_token=; HttpOnly; Path=/; SameSite=Strict; Max-Age=0'
  )

  return res.json({ message: '로그아웃되었습니다.' })
}
