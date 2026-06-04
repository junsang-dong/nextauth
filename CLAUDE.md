# CLAUDE.md — NextAuth Project Context

Claude Code가 이 프로젝트를 작업할 때 참고하는 컨텍스트 파일입니다.

---

## 프로젝트 개요

**NextAuth**는 바이브코더를 위한 모듈형 인증 플랫폼입니다.  
Provider를 교체해도 컴포넌트 코드를 수정할 필요가 없는 **일관된 인터페이스**가 핵심 설계 원칙입니다.

- **배포 URL:** https://goorm-nextauth.vercel.app
- **리포지토리:** https://github.com/junsang-dong/nextauth
- **로컬 개발:** `npm run dev` → http://localhost:5191

---

## 기술 스택

| 레이어 | 기술 |
|--------|------|
| Frontend | React 18 + Vite 5 + TypeScript |
| Routing | React Router v6 |
| Auth (Managed) | Supabase Auth (`@supabase/supabase-js`) |
| Auth (Custom) | Neon PostgreSQL + JWT + bcrypt |
| API | Vercel Serverless Functions (TypeScript) |
| Dev API Server | Express + tsx (로컬 전용) |
| i18n | 자체 구현 React Context (외부 라이브러리 없음) |
| Styling | 순수 CSS (CSS Variables 기반) |

---

## 개발 서버 구조

```
npm run dev
  ├── vite (port 5191)          ← React 앱
  └── tsx watch api-dev-server.ts (port 5192)  ← API 서버

/api/* 요청 → Vite proxy → 5192 (로컬)
/api/* 요청 → Vercel Functions (프로덕션)
```

**중요:** `vite`만 단독 실행하면 `/api/*` 호출이 TypeScript 소스를 반환함. 반드시 `npm run dev` 사용.

---

## 핵심 파일 위치

```
src/core/types.ts          — User, IAuthProvider, AuthContextValue 인터페이스
src/core/AuthProvider.tsx  — 멀티 Provider React Context
src/core/AuthGuard.tsx     — 라우트 보호 (미인증 시 /login 리다이렉트)
src/core/useAuth.ts        — 공통 Hook
src/i18n/translations.ts   — EN/KO/JA/ZH 번역 문자열 전체
src/config/auth.config.ts  — VITE_AUTH_PROVIDER 환경변수 읽기
scripts/migrate.ts         — Neon DB 컬럼 마이그레이션
api-dev-server.ts          — 로컬 개발용 Express API 래퍼
```

---

## Provider 추가 규칙

새 Provider를 추가할 때 아래 패턴을 따릅니다.

1. `src/providers/XxxAuthProvider.ts` 생성 — `IAuthProvider` 인터페이스 구현
2. `src/main.tsx`의 `buildProviders()` 함수에 등록
3. `src/pages/LoginPage.tsx`의 `PROVIDER_META` 배열에 UI 메타 추가
4. `src/i18n/translations.ts`에 provider 설명 문자열 추가
5. OAuth 흐름이 있으면 `api/auth/{provider}.ts` + `api/auth/callback/{provider}.ts` 생성
6. `api-dev-server.ts`에 GET 라우트 추가

---

## 환경변수 규칙

| 접두사 | 용도 |
|--------|------|
| `VITE_` | 클라이언트 번들에 포함됨 (민감 정보 금지) |
| 없음 | Vercel 서버사이드 전용 (`DATABASE_URL`, `JWT_SECRET` 등) |

`.env.local`은 `.gitignore`에 포함 — 절대 커밋하지 않음.

---

## DB 스키마 변경 시

```bash
# 마이그레이션 스크립트 실행
npx tsx scripts/migrate.ts
```

`scripts/migrate.ts`에 `ALTER TABLE` 구문을 추가한 후 실행합니다.  
`sql.unsafe()`는 `@neondatabase/serverless`에서 지원하지 않으므로 태그드 템플릿 리터럴만 사용.

---

## 주요 설계 결정 이력

| 결정 | 이유 |
|------|------|
| 멀티 Provider를 Context에서 Map으로 관리 | Provider 전환 시 컴포넌트 코드 변경 불필요 |
| Supabase는 Legacy anon key(`eyJ...`) 사용 | `sb_publishable_` 형식이 일부 SDK 버전에서 동작 안 함 |
| Vite proxy + Express API 서버 병행 | Vite는 Vercel Functions 실행 불가 |
| i18n을 외부 라이브러리 없이 구현 | 의존성 최소화, 번들 크기 절감 |
| `getSession()` 사용 (Supabase) | OAuth 리다이렉트 후 세션 자동 복원 필요 |

---

## 프로덕션 배포 시 체크리스트

- [ ] Vercel 환경변수에 `NEXTAUTH_URL=https://goorm-nextauth.vercel.app` 설정
- [ ] Supabase → URL Configuration → Site URL 프로덕션 URL로 변경
- [ ] Google Cloud Console → Authorized origins/redirect URIs에 프로덕션 URL 추가
- [ ] `npm run build` 로컬에서 사전 확인

---

## 로드맵

- **Phase 3** 🔜 Naver / Kakao OAuth
- **Phase 4** 🔜 Multi-Provider 계정 연결, AI Agent 인증 (MCP Auth, API Key Vault)
