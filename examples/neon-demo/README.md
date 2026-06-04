# Neon Demo (Vercel + Neon PostgreSQL)

**난이도:** ⭐⭐ 쉬움 | Neon 계정 필요

JWT + bcrypt + Neon PostgreSQL을 사용한 실서비스용 인증 데모입니다.

## 사전 준비

### 1. Neon 데이터베이스 생성

1. [neon.tech](https://neon.tech) 가입 → 프로젝트 생성
2. Connection String 복사 (`postgresql://...`)

### 2. DB 스키마 초기화

Neon SQL Editor에서 아래 쿼리를 실행합니다:

```sql
CREATE TABLE users (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email         VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name          VARCHAR(100),
  role          VARCHAR(50) DEFAULT 'user',
  created_at    TIMESTAMP DEFAULT NOW()
);

-- 테스트 계정 생성 (bcrypt hash of 'password123')
-- 실제 운영 시에는 /api/auth/register API로 생성하세요
```

### 3. 환경변수 설정

```bash
cp .env.example .env.local
```

`.env.local` 수정:

```env
VITE_AUTH_PROVIDER=neon
DATABASE_URL=postgresql://user:pass@ep-xxxx.us-east-2.aws.neon.tech/neondb?sslmode=require
JWT_SECRET=최소-32자-이상의-랜덤-문자열
```

## 실행 방법

```bash
npm install
npm run dev
```

## API 엔드포인트

| 메서드 | 경로 | 역할 |
|--------|------|------|
| POST | /api/auth/register | 회원가입 |
| POST | /api/auth/login | 로그인 → JWT 쿠키 발급 |
| POST | /api/auth/logout | 로그아웃 (쿠키 삭제) |
| GET | /api/auth/me | 현재 사용자 정보 |

### 회원가입 예시

```bash
curl -X POST http://localhost:5173/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"테스터"}'
```

### 로그인 예시

```bash
curl -X POST http://localhost:5173/api/auth/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{"email":"test@example.com","password":"password123"}'
```

## 보안 특징

- 비밀번호: bcrypt(saltRounds: 12) 해시
- JWT: httpOnly Cookie 저장 (XSS 방어)
- Token 만료: Access 1시간
- SameSite=Strict (CSRF 방어)

## Vercel 배포

```bash
npm i -g vercel
vercel

# 환경변수 설정
vercel env add DATABASE_URL
vercel env add JWT_SECRET
```

## LocalStorage Demo에서 마이그레이션

`.env.local`에서 한 줄만 변경합니다:

```diff
- VITE_AUTH_PROVIDER=local
+ VITE_AUTH_PROVIDER=neon
```

컴포넌트 코드(`useAuth`, `AuthGuard` 등)는 **변경 불필요**합니다.
