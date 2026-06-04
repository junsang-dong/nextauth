# AGENTS.md — AI Agent 협업 및 확장 가이드

NextAuth 프로젝트에서 AI Agent와의 협업 방식, 구현 과정, Phase 4 확장 설계를 정리합니다.

---

## 1. Claude Code와의 협업 세션 요약

### 진행 방식
이 프로젝트는 **Claude Code (claude-sonnet-4-6)** 와 함께 대화형으로 구현했습니다.  
기술 명세서 → 요구사항 확인 → 단계별 구현 → 오류 진단 및 수정의 사이클로 진행했습니다.

### 주요 협업 패턴

| 패턴 | 설명 | 예시 |
|------|------|------|
| **스크린샷 진단** | 브라우저 콘솔 화면을 첨부하면 오류 원인 파악 | DevTools 콘솔 에러 → 원인 분석 → 코드 수정 |
| **대시보드 화면 확인** | Supabase/Google 설정 화면을 공유하면 정확한 설정 위치 안내 | API Keys 페이지 → "Publishable key 사용" 안내 |
| **환경 기반 진단** | 로그 파일 확인 → 실제 에러 메시지 기반 수정 | `cat /tmp/nextauth-dev.log` → NeonDbError 확인 |
| **단계적 구현** | Phase 1 → 2 → 3 순서로 점진적 기능 추가 | 각 Phase 완료 후 테스트 → 다음 Phase 진행 |

### Claude Code가 수행한 작업 목록

```
프로젝트 초기화     npm create 없이 직접 파일 생성 (package.json, tsconfig 등)
SDK 구현           IAuthProvider 인터페이스 + 4개 Provider 클래스
API 구현           Vercel Serverless Functions 4종 + Google OAuth 2종
개발 환경 구성     Express API 서버 + Vite proxy 설정
DB 마이그레이션    Neon 스키마 분석 → ALTER TABLE 스크립트
오류 진단          콘솔/로그 분석 → 원인 파악 → 코드 수정
i18n 시스템        외부 라이브러리 없이 4개 언어 Context 구현
README 작성        EN/KO/JA/ZH 4개 언어 버전
Git 관리           .gitignore 생성, 커밋 메시지 작성, GitHub 푸시
파비콘 생성        SVG 직접 작성 (브랜드 컬러 "NA" 로고마크)
```

---

## 2. CLAUDE.md 활용 가이드

`CLAUDE.md` 파일은 새 Claude Code 세션이 시작될 때 프로젝트 컨텍스트를 즉시 파악할 수 있도록 합니다.

### 효과적인 CLAUDE.md 작성 원칙

```markdown
1. 프로젝트 목적과 배포 URL을 첫 섹션에 명시
2. 개발 서버 실행 방법과 포트 구조 설명
3. 핵심 파일 위치를 절대 경로가 아닌 상대 경로로 기재
4. 주요 설계 결정과 그 이유를 이력 형태로 기록
5. 새 기능 추가 시 따라야 할 패턴을 단계별로 명시
6. 환경변수 보안 규칙 명시 (VITE_ 접두사 여부)
```

### 세션 시작 시 Claude에게 전달할 컨텍스트

```
"CLAUDE.md를 참고해서 [작업 내용]을 도와줘"
```

---

## 3. Phase 4 — AI Agent 인증 확장 설계

NextAuth는 사람 사용자뿐 아니라 **AI Agent**의 인증도 지원하도록 설계되어 있습니다.

### 3.1 Agent 인증 방식

```
[AI Agent]
    ↓
[API Key Auth]           — 단순 서비스 간 통신
[JWT Agent Token]        — 단기 작업 토큰 (15분~1시간)
[OAuth 2.0 Client Credentials] — 표준 M2M 인증
[MCP Auth]               — Model Context Protocol 기반 인증
```

### 3.2 API Key Vault 설계

```typescript
// Phase 4 예정: AgentAuthProvider
interface AgentIdentity {
  agentId: string          // Agent 고유 식별자
  agentType: 'assistant' | 'worker' | 'orchestrator'
  scopes: string[]         // 허용된 작업 범위
  ownerId: string          // 위임한 사람 사용자 ID
  expiresAt: string        // 토큰 만료 시각
}
```

```sql
-- Phase 4 예정 DB 스키마
CREATE TABLE agent_tokens (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID REFERENCES users(id),
  agent_id    VARCHAR(255) NOT NULL,
  api_key     TEXT UNIQUE NOT NULL,  -- sha256 해시로 저장
  scopes      TEXT[],
  expires_at  TIMESTAMP,
  created_at  TIMESTAMP DEFAULT NOW()
);
```

### 3.3 MCP Auth 통합

Supabase MCP, Neon MCP 등 MCP 서버와 연동하기 위한 인증 흐름:

```
Claude Agent
    → MCP Server (nextauth MCP)
    → AgentAuthProvider.verifyToken(mcpToken)
    → 사용자 대신 작업 수행 (위임된 권한 내)
```

### 3.4 Agent 인증 API (Phase 4 예정)

| 메서드 | 경로 | 역할 |
|--------|------|------|
| `POST` | `/api/agent/token` | Agent 토큰 발급 (사람 사용자 인증 필요) |
| `POST` | `/api/agent/verify` | Agent 토큰 유효성 검증 |
| `DELETE` | `/api/agent/token/:id` | 토큰 폐기 |
| `GET` | `/api/agent/tokens` | 발급된 토큰 목록 |

---

## 4. AI-Assisted Development 모범 사례

이 프로젝트를 통해 검증된 Claude Code 활용 패턴입니다.

### 효과적인 프롬프트 패턴

```
✅ 좋은 예:
"api/auth/callback/google.ts에서 500 에러가 발생해. 
 콘솔 로그를 첨부할게. 원인을 분석하고 수정해줘."

✅ 좋은 예:
"Phase 2 Supabase Provider를 추가해줘. 
 기존 NeonAuthProvider와 동일한 IAuthProvider 인터페이스를 구현하고
 loginWithOAuth도 포함해줘."

❌ 피해야 할 예:
"인증 시스템 만들어줘" (범위 불명확)
"오류 수정해줘" (어떤 오류인지 정보 없음)
```

### 오류 진단 제공 방법

1. **브라우저 콘솔** 스크린샷 → 네트워크 탭 포함
2. **서버 로그** → `cat /tmp/nextauth-dev.log`
3. **현재 코드 컨텍스트** → IDE에서 관련 파일 열기 (ide_selection 활용)

### 점진적 구현 전략

```
Phase 1 (LocalStorage) → 검증 → Phase 2 (Supabase) → 검증 → Phase 3 (OAuth)
```

각 Phase를 완료하고 실제 브라우저에서 동작을 확인한 후 다음 Phase로 진행하는 방식이
오류를 조기에 발견하고 복잡도를 관리하는 데 효과적이었습니다.

---

## 5. 메모리 시스템 활용

Claude Code의 프로젝트 메모리(`.claude/` 디렉토리)를 통해 세션 간 컨텍스트가 유지됩니다.

```
.claude/
└── projects/
    └── -Users-jmac-Desktop-goorm-260604-nextauth-v1/
        └── memory/
            ├── MEMORY.md          # 메모리 인덱스
            └── project_nextauth.md # 프로젝트 상태 기록
```

새 세션에서도 Provider 구조, 설계 결정, 트러블슈팅 이력이 자동으로 로드됩니다.

---

## 6. 향후 Agent 활용 시나리오

```
시나리오 A: 코드 리뷰 Agent
  → /code-review ultra 로 전체 브랜치 심층 리뷰

시나리오 B: 배포 자동화 Agent
  → Vercel 배포 상태 모니터링 → 실패 시 알림 + 롤백

시나리오 C: 다음 Phase 자동 구현
  → CLAUDE.md + Phase 4 명세서 → Naver/Kakao OAuth 자동 구현

시나리오 D: 보안 감사 Agent
  → /security-review → 인증 로직 취약점 스캔
```
