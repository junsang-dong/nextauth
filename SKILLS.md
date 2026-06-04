# SKILLS.md — NextAuth 기술 역량 정리

이 프로젝트를 통해 구현하고 검증된 기술 역량을 영역별로 정리합니다.

---

## 1. 인증 아키텍처 설계

### 모듈형 Provider 패턴
- 공통 인터페이스(`IAuthProvider`)를 정의하고 각 인증 방식을 별도 클래스로 구현
- `AuthProvider` React Context가 Provider Map을 관리 → 런타임 전환 가능
- 컴포넌트 레이어는 Provider 구현체를 알지 못함 (`useAuth()` 훅만 사용)

```typescript
// 어떤 Provider를 써도 컴포넌트 코드는 동일
const { login, logout, user } = useAuth()
```

### 지원 인증 방식
| 방식 | 구현 |
|------|------|
| LocalStorage (학습용) | 내장 테스트 계정, 해시 없음 |
| JWT + bcrypt (Neon) | httpOnly Cookie, saltRounds 12, 1h 만료 |
| Supabase Auth (관리형) | SDK 기반, 세션 자동 관리 |
| Google OAuth 2.0 | Authorization Code Flow, state CSRF 방어 |

---

## 2. 프론트엔드 (React + TypeScript)

### React 패턴
- **Context API** — 인증 상태와 i18n 상태를 각각 독립 Context로 분리
- **Custom Hook** — `useAuth()`, `useI18n()` 로 내부 구현 캡슐화
- **Compound Component** — `AuthProvider` + `AuthGuard` + `useAuth` 삼위일체
- **Route Protection** — `AuthGuard`에서 `useEffect` + `useNavigate`로 미인증 시 자동 리다이렉트

### TypeScript 활용
- 엄격 모드(`strict: true`) 적용
- `IAuthProvider` 인터페이스로 Duck Typing 강제
- `UserRole`, `AuthProviderType`, `OAuthProviderType` 유니온 타입
- 제네릭 없이 타입 안전성 확보

### i18n (직접 구현)
- 외부 라이브러리 없이 React Context + `localStorage`로 구현
- `t(key, vars?)` 함수로 변수 보간 지원 (`{name}` → 실제 값)
- 4개 언어: EN(기본) / KO / JA / ZH
- 새 언어 추가 시 `translations.ts`에 객체 하나만 추가

---

## 3. 백엔드 API (Vercel Serverless Functions)

### 보안 구현
- 비밀번호: `bcrypt(saltRounds: 12)` 해시
- JWT: `httpOnly; SameSite=Strict` 쿠키로 전달 (XSS 방어)
- OAuth CSRF: `state` 파라미터 + `httpOnly` 쿠키 검증
- 환경변수 분리: `VITE_` 접두사(클라이언트) vs 서버 전용

### Google OAuth 서버사이드 흐름 구현
```
/api/auth/google       → state 생성 → Google 동의 화면 리다이렉트
/api/auth/callback/google → code 교환 → 사용자 정보 조회 → Neon 저장 → JWT 발급
```

### 로컬 개발 환경 구성
- Vercel Functions는 로컬에서 직접 실행 불가 → Express 래퍼 서버 구성
- Vite proxy(`/api → localhost:5192`)로 클라이언트-서버 연결
- `concurrently`로 두 서버 동시 실행

---

## 4. 데이터베이스 (Neon PostgreSQL)

### 스키마 설계
```sql
users (id UUID, email, password_hash, name, role, created_at)
```

### 마이그레이션 전략
- 기존 테이블 컬럼 존재 여부를 `information_schema.columns`로 확인
- 누락된 컬럼만 `ALTER TABLE ADD COLUMN`으로 추가 (idempotent)
- `@neondatabase/serverless`의 태그드 템플릿 리터럴로 SQL Injection 방지

---

## 5. RBAC (역할 기반 접근 제어)

```
admin(4) > manager(3) > premium(2) > user(1) > guest(0)
```

- 역할 계층을 숫자 가중치로 표현 → `>=` 비교 한 줄로 권한 체크
- 라우트별 최소 역할을 `permissions.ts`에서 선언적으로 관리
- `hasRole()`, `canAccess()` 를 `useAuth()` 훅으로 노출

---

## 6. Supabase 통합

- `supabase.auth.signInWithPassword()` / `signUp()` / `signOut()`
- `getSession()` 사용 → OAuth 리다이렉트 후 URL hash 자동 처리
- Google OAuth를 Supabase SDK 한 줄로 위임: `signInWithOAuth({ provider: 'google' })`
- 신규 API 키 형식(`sb_publishable_`) 호환성 이슈 해결 → Legacy anon key 우선 사용

---

## 7. 배포 및 운영

### Vercel 배포
- `vercel.json`으로 SPA fallback 라우팅 구성
- `VITE_` 환경변수는 빌드 타임에 번들에 포함 → Vercel 환경변수에 등록 필수
- API Functions는 `api/` 디렉토리 구조로 자동 라우팅

### 멀티 환경 설정 관리
| 환경 | 설정 파일 |
|------|-----------|
| 로컬 개발 | `.env.local` (gitignore) |
| 프로덕션 | Vercel Dashboard 환경변수 |
| 공유 템플릿 | `.env.example` (커밋됨) |

---

## 8. 개발 경험(DX) 개선

- `.env.example` — 온보딩 시간 단축
- `scripts/migrate.ts` — DB 스키마 변경을 코드로 관리
- `CLAUDE.md` — AI 어시스턴트에게 프로젝트 컨텍스트 전달
- README 4개 언어 버전 (EN / KO / JA / ZH)
- SVG Favicon — 다크 네이비 배경 + 브랜드 컬러 "NA" 로고마크

---

## 9. 트러블슈팅 경험

| 문제 | 원인 파악 | 해결 |
|------|-----------|------|
| API가 TS 소스 반환 | Vite는 Serverless Function 실행 불가 | Express 래퍼 + Vite proxy |
| Supabase "Invalid credentials" | Site URL 불일치 (`localhost:3000` vs `5191`) | URL Configuration 수정 |
| Supabase 가입 후 user null | `signUp()` 성공 응답에도 user 없을 수 있음 | 반환값 `data.user` 명시 체크 |
| Neon "column does not exist" | 기존 테이블 스키마 불일치 | `migrate.ts` 마이그레이션 스크립트 |
| Google OAuth "redirect_uri_mismatch" | JavaScript origins에 path 포함 | origins는 도메인만, URIs에 path 입력 |
| Supabase `sb_publishable_` 키 오류 | 신규 키 형식 SDK 호환성 | Legacy `eyJ...` anon key 우선 사용 |
