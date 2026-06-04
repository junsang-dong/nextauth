# LocalStorage Demo

**난이도:** ⭐ 매우 쉬움 | 외부 서비스 불필요

LocalStorage Provider를 사용한 인증 데모입니다. 별도 서버/DB 없이 브라우저만으로 동작합니다.

## 실행 방법

```bash
# 루트 디렉토리에서
cp .env.example .env.local
# .env.local 에서 VITE_AUTH_PROVIDER=local 확인 (기본값)

npm install
npm run dev
```

## 테스트 계정

| 이메일 | 비밀번호 | 역할 |
|--------|---------|------|
| admin@test.com | admin | admin |
| user@test.com | user | user |

로그인 페이지에서 계정을 클릭하면 자동으로 입력됩니다.

## 동작 방식

```
사용자 로그인
  → LocalAuthProvider.login() 호출
  → 내장 테스트 계정과 이메일/비밀번호 비교
  → 일치 시 localStorage.setItem('nextauth_user', JSON.stringify(user))
  → AuthContext.user 상태 업데이트
  → /dashboard 로 리다이렉트

페이지 새로고침
  → LocalAuthProvider.getUser() 호출
  → localStorage.getItem('nextauth_user') 읽기
  → 세션 복원

로그아웃
  → LocalAuthProvider.logout() 호출
  → localStorage.removeItem('nextauth_user')
  → /login 으로 리다이렉트
```

## 주의사항

- 학습/프로토타입 전용, 실서비스 사용 금지
- 비밀번호가 평문으로 비교됨 (해시 없음)
- 탭 간 세션 동기화 없음
- 브라우저 개발자 도구 → Application → Local Storage에서 데이터 확인 가능

## 다음 단계

실서비스를 위해서는 [Neon Demo](../neon-demo/README.md)로 마이그레이션하세요.
Provider를 변경해도 컴포넌트 코드(`useAuth`, `AuthGuard` 등)는 **수정 불필요**합니다.
