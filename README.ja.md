# NextAuth

> **Build Authentication in Minutes**

Vibe Coderのためのモジュール型認証プラットフォーム。Providerを1つ選ぶだけで、すぐに動く認証システム。

**他の言語:** [English](README.md) · [한국어](README.ko.md) · [中文](README.zh.md)

---

## 主な機能

- **1行でProvider切り替え** — `VITE_AUTH_PROVIDER`を変えるだけで認証方式が変わる
- **統一API** — `useAuth()`、`AuthGuard`、`AuthProvider`はどのProviderでも同じように動作
- **マルチProviderログインUI** — ログイン画面でNeon / Supabaseを選択可能
- **Google OAuth** — Supabase SDKまたはNeonサーバーサイド方式に両対応
- **RBAC** — 5段階のロール階層を内蔵
- **プロダクション対応** — NeonはJWT + bcrypt、SupabaseはManaged Authを使用

---

## 対応Provider

| Provider | 状態 | 推奨環境 | 必要アカウント |
|----------|------|----------|---------------|
| `local` | ✅ Phase 1 | ハッカソン、プロトタイプ | 不要 |
| `neon` | ✅ Phase 1 | SaaS、本番環境 | Neonアカウント |
| `supabase` | ✅ Phase 2 | MVP、マネージド認証 | Supabaseアカウント |
| `google` | ✅ Phase 3 | B2B、AIサービス | Google Cloud Console |
| `naver` | 🔜 Phase 3 | 韓国向けB2C | Naver Developers |
| `kakao` | 🔜 Phase 3 | モバイル、コミュニティ | Kakao Developers |

---

## クイックスタート

```bash
git clone https://github.com/junsang-dong/nextauth.git
cd nextauth
npm install
cp .env.example .env.local
npm run dev
```

`http://localhost:5191`にアクセスし、`admin@test.com / admin`でログイン（LocalStorageモード）。

---

## 環境変数設定

`.env.example`をコピーして、使用するProviderの値を入力します。

### Phase 1 — LocalStorage（設定不要）

```env
VITE_AUTH_PROVIDER=local
```

### Phase 1 — Vercel + Neon

```env
VITE_AUTH_PROVIDER=neon
DATABASE_URL=postgresql://user:pass@ep-xxxx.neon.tech/neondb?sslmode=require
JWT_SECRET=32文字以上のランダムな文字列
NEXTAUTH_URL=http://localhost:5191
```

DBマイグレーション:

```bash
npx tsx scripts/migrate.ts
```

### Phase 2 — Supabase

```env
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

> Project Settings → API Keys → **Legacy anon key**（`eyJ...`形式）を使用

**Supabaseダッシュボード必須設定:**

```
Authentication → Confirm email → OFF（開発中）
Authentication → URL Configuration → Site URL → http://localhost:5191
Authentication → URL Configuration → Redirect URLs → http://localhost:5191/**
```

### Phase 3 — Google OAuth

```env
GOOGLE_CLIENT_ID=123456789-xxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxxxxxxxxxxxxxxxxxxxxxx
NEXTAUTH_URL=http://localhost:5191
```

**Google Cloud Console設定:**

1. APIとサービス → 認証情報 → OAuth 2.0クライアントIDを作成
2. 承認済みJavaScriptオリジン: `http://localhost:5191`（パスなし）
3. 承認済みリダイレクトURI: `http://localhost:5191/api/auth/callback/google`

---

## 開発サーバー

```bash
npm run dev        # Vite(5191) + APIサーバー(5192) 同時起動
```

---

## SDK リファレンス

### useAuth Hook

```tsx
const {
  user, isAuthenticated, activeProvider,
  login, logout, register,
  loginWithOAuth,   // ('google' | 'naver' | 'kakao') => Promise<void>
  hasRole, canAccess,
} = useAuth()
```

### AuthGuard

```tsx
<AuthGuard>
  <DashboardPage />           {/* user以上 */}
</AuthGuard>

<AuthGuard requiredRole="admin">
  <AdminPage />               {/* adminのみ */}
</AuthGuard>
```

---

## RBAC ロール階層

```
admin (4) > manager (3) > premium (2) > user (1) > guest (0)
```

---

## トラブルシューティング

### Supabase — "Invalid login credentials"

| 原因 | 解決策 |
|------|--------|
| メール未認証 | Authentication → Confirm email → **OFF** |
| Site URL不一致 | URL Configuration → Site URL → `http://localhost:5191` |
| APIキー形式の問題 | Legacy anon key（`eyJ...`）を使用 |

### Google OAuth設定エラー

- JavaScript origins: `http://localhost:5191`（パスなし）
- Redirect URIs: `http://localhost:5191/api/auth/callback/google`
- `NEXTAUTH_URL`: 末尾の`/`なし

---

## ロードマップ

- **Phase 1** ✅ LocalStorage + Neon JWT · useAuth · AuthGuard · RBAC
- **Phase 2** ✅ Supabase Auth · マルチProvider UI · 会員登録フロー
- **Phase 3** ✅ Google OAuth
- **Phase 3** 🔜 Naver / Kakao OAuth
- **Phase 4** 🔜 マルチProvider アカウント連携 · AI Agent認証

---

*NextPlatform · nextplatform.net*
