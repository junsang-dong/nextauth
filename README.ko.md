# NextAuth

> **Build Authentication in Minutes**

바이브코더를 위한 모듈형 인증 플랫폼. Provider 1개 선택으로 즉시 동작하는 인증 시스템.

**다른 언어:** [English](README.md) · [日本語](README.ja.md) · [中文](README.zh.md)

---

## 주요 기능

- **한 줄 Provider 전환** — `VITE_AUTH_PROVIDER` 변경만으로 전체 인증 방식 교체
- **일관된 API** — `useAuth()`, `AuthGuard`, `AuthProvider`는 모든 Provider에서 동일하게 동작
- **멀티 Provider 로그인 UI** — 로그인 화면에서 Neon / Supabase 선택 가능
- **Google OAuth** — Supabase SDK 또는 Neon 서버사이드 방식 모두 지원
- **RBAC** — 5단계 역할 계층 내장
- **프로덕션 준비** — Neon은 JWT + bcrypt, Supabase는 관리형 Auth 사용

---

## 지원 Provider

| Provider | 상태 | 권장 환경 | 필요 계정 |
|----------|------|-----------|-----------|
| `local` | ✅ Phase 1 | 해커톤, 프로토타입 | 없음 |
| `neon` | ✅ Phase 1 | SaaS, 실서비스 | Neon 계정 |
| `supabase` | ✅ Phase 2 | MVP, 관리형 인증 | Supabase 계정 |
| `google` | ✅ Phase 3 | B2B, AI 서비스 | Google Cloud Console |
| `naver` | 🔜 Phase 3 | 국내 B2C | Naver Developers |
| `kakao` | 🔜 Phase 3 | 모바일, 커뮤니티 | Kakao Developers |

---

## 다국어 지원 (i18n)

로그인 화면과 내비게이션 바에서 언어를 전환할 수 있습니다.

| 코드 | 언어 |
|------|------|
| `EN` | English (기본) |
| `KO` | 한국어 |
| `JA` | 日本語 |
| `ZH` | 中文 |

선택한 언어는 `localStorage`에 저장되어 새로고침 후에도 유지됩니다.  
모든 텍스트는 [`src/i18n/translations.ts`](src/i18n/translations.ts)에서 관리합니다.

---

## 빠른 시작

```bash
git clone https://github.com/junsang-dong/nextauth.git
cd nextauth
npm install
cp .env.example .env.local
npm run dev
```

`http://localhost:5191` 접속 후 `admin@test.com / admin`으로 로그인하세요 (LocalStorage 모드).

---

## 환경변수 설정

`.env.example`을 복사한 후 사용할 Provider의 값을 입력합니다.

### Phase 1 — LocalStorage (설정 불필요)

```env
VITE_AUTH_PROVIDER=local
```

### Phase 1 — Vercel + Neon

```env
VITE_AUTH_PROVIDER=neon
DATABASE_URL=postgresql://user:pass@ep-xxxx.neon.tech/neondb?sslmode=require
JWT_SECRET=최소-32자-이상의-랜덤-문자열
NEXTAUTH_URL=http://localhost:5191
```

DB 마이그레이션:

```bash
npx tsx scripts/migrate.ts
```

### Phase 2 — Supabase

```env
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

> Project Settings → API Keys → **Legacy anon key** (`eyJ...` 형식) 사용

**Supabase 대시보드 필수 설정:**

```
Authentication → Sign In / Providers → Confirm email → OFF (개발 중)
Authentication → URL Configuration → Site URL → http://localhost:5191
Authentication → URL Configuration → Redirect URLs → http://localhost:5191/**
```

### Phase 3 — Google OAuth

```env
GOOGLE_CLIENT_ID=123456789-xxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxxxxxxxxxxxxxxxxxxxxxx
NEXTAUTH_URL=http://localhost:5191
```

**Google Cloud Console 설정:**

1. API 및 서비스 → 사용자 인증 정보 → OAuth 2.0 클라이언트 ID 생성
2. Authorized JavaScript origins: `http://localhost:5191` (경로 없이 도메인만)
3. Authorized redirect URIs: `http://localhost:5191/api/auth/callback/google`

---

## 개발 서버

```bash
npm run dev        # Vite(5191) + API 서버(5192) 동시 실행
npm run dev:app    # Vite만
npm run dev:api    # API 서버만
```

---

## SDK 사용법

### useAuth Hook

```tsx
const {
  user, isAuthenticated, activeProvider,
  login, logout, register,
  loginWithOAuth,   // ('google' | 'naver' | 'kakao') => Promise<void>
  hasRole, canAccess,
} = useAuth()
```

### AuthGuard (라우트 보호)

```tsx
<AuthGuard>
  <DashboardPage />           {/* user 이상 */}
</AuthGuard>

<AuthGuard requiredRole="admin">
  <AdminPage />               {/* admin만 */}
</AuthGuard>
```

### Google 로그인 버튼

```tsx
const { loginWithOAuth } = useAuth()
<button onClick={() => loginWithOAuth('google')}>Google로 로그인</button>
```

---

## RBAC 역할 계층

```
admin (4) > manager (3) > premium (2) > user (1) > guest (0)
```

| 역할 | 기본 접근 범위 |
|------|--------------|
| `guest` | 공개 페이지만 |
| `user` | 대시보드, 기본 기능 |
| `premium` | user + 프리미엄 기능 |
| `manager` | premium + 팀 관리 |
| `admin` | 전체 + 관리자 패널 |

---

## 트러블슈팅

### Supabase — "Invalid login credentials"

| 원인 | 해결 |
|------|------|
| 이메일 인증 미완료 | Authentication → Confirm email → **OFF** |
| Site URL 불일치 | URL Configuration → Site URL → `http://localhost:5191` |
| API 키 형식 오류 | Legacy anon key (`eyJ...`) 사용 |

### Neon — 500 에러 / "column does not exist"

```bash
npx tsx scripts/migrate.ts
```

### Google OAuth 설정 오류

- JavaScript origins: `http://localhost:5191` (경로 없이)
- Redirect URIs: `http://localhost:5191/api/auth/callback/google`
- `NEXTAUTH_URL`: 끝에 `/` 없이 입력

---

## 로드맵

- **Phase 1** ✅ LocalStorage + Neon JWT · useAuth · AuthGuard · RBAC
- **Phase 2** ✅ Supabase Auth · 멀티 Provider UI · 회원가입
- **Phase 3** ✅ Google OAuth
- **i18n** ✅ EN / KO / JA / ZH 언어 전환 (로그인 화면 + 내비게이션 바)
- **Phase 3** 🔜 Naver / Kakao OAuth
- **Phase 4** 🔜 멀티 Provider 계정 연결 · AI Agent 인증

---

*NextPlatform · nextplatform.net*
