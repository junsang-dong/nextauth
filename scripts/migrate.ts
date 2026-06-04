import { config } from 'dotenv'
config({ path: '.env.local' })

import { neon } from '@neondatabase/serverless'

const sql = neon(process.env.DATABASE_URL!)

async function migrate() {
  console.log('Connecting to Neon...')

  const columns = await sql`
    SELECT column_name
    FROM information_schema.columns
    WHERE table_name = 'users'
  `
  const existing = columns.map((c) => c.column_name as string)
  console.log('현재 컬럼:', existing.join(', '))

  if (!existing.includes('role')) {
    await sql`ALTER TABLE users ADD COLUMN role VARCHAR(50) DEFAULT 'user'`
    console.log("✓ 'role' 컬럼 추가 완료")
  } else {
    console.log("- 'role' 컬럼 이미 존재")
  }

  console.log('마이그레이션 완료!')
}

migrate().catch((err) => {
  console.error('마이그레이션 실패:', err.message)
  process.exit(1)
})
