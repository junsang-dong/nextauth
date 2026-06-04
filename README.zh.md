# NextAuth

> **Build Authentication in Minutes**

面向 Vibe Coder 的模块化认证平台。选择一个 Provider，立即获得可用的认证系统。

**其他语言:** [English](README.md) · [한국어](README.ko.md) · [日本語](README.ja.md)

---

## 主要特性

- **一行切换 Provider** — 只需修改 `VITE_AUTH_PROVIDER`，整套认证方式即刻切换
- **统一 API** — `useAuth()`、`AuthGuard`、`AuthProvider` 在所有 Provider 下行为一致
- **多 Provider 登录 UI** — 用户可在登录页面选择 Neon 或 Supabase
- **Google OAuth** — 支持 Supabase SDK 及 Neon 服务端两种方式
- **RBAC** — 内置 5 级角色权限体系
- **生产就绪** — Neon 使用 JWT + bcrypt，Supabase 使用托管认证

---

## 支持的 Provider

| Provider | 状态 | 推荐场景 | 所需账号 |
|----------|------|----------|----------|
| `local` | ✅ Phase 1 | 黑客马拉松、原型验证 | 无 |
| `neon` | ✅ Phase 1 | SaaS、生产环境 | Neon 账号 |
| `supabase` | ✅ Phase 2 | MVP、托管认证 | Supabase 账号 |
| `google` | ✅ Phase 3 | B2B、AI 服务 | Google Cloud Console |
| `naver` | 🔜 Phase 3 | 韩国本土 B2C | Naver Developers |
| `kakao` | 🔜 Phase 3 | 移动端、社区 | Kakao Developers |

---

## 快速开始

```bash
git clone https://github.com/junsang-dong/nextauth.git
cd nextauth
npm install
cp .env.example .env.local
npm run dev
```

访问 `http://localhost:5191`，使用 `admin@test.com / admin` 登录（LocalStorage 模式）。

---

## 环境变量配置

复制 `.env.example` 为 `.env.local`，填入所选 Provider 的配置项。

### Phase 1 — LocalStorage（无需配置）

```env
VITE_AUTH_PROVIDER=local
```

### Phase 1 — Vercel + Neon

```env
VITE_AUTH_PROVIDER=neon
DATABASE_URL=postgresql://user:pass@ep-xxxx.neon.tech/neondb?sslmode=require
JWT_SECRET=至少32位随机字符串
NEXTAUTH_URL=http://localhost:5191
```

执行数据库迁移：

```bash
npx tsx scripts/migrate.ts
```

### Phase 2 — Supabase

```env
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

> 请使用 Project Settings → API Keys → **Legacy anon key**（`eyJ...` 格式）

**Supabase 控制台必要设置：**

```
Authentication → Confirm email → OFF（开发阶段）
Authentication → URL Configuration → Site URL → http://localhost:5191
Authentication → URL Configuration → Redirect URLs → http://localhost:5191/**
```

### Phase 3 — Google OAuth

```env
GOOGLE_CLIENT_ID=123456789-xxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxxxxxxxxxxxxxxxxxxxxxx
NEXTAUTH_URL=http://localhost:5191
```

**Google Cloud Console 配置：**

1. API 和服务 → 凭据 → 创建 OAuth 2.0 客户端 ID
2. 已获授权的 JavaScript 来源：`http://localhost:5191`（不含路径）
3. 已获授权的重定向 URI：`http://localhost:5191/api/auth/callback/google`

---

## 开发服务器

```bash
npm run dev        # 同时启动 Vite(5191) + API 服务器(5192)
```

---

## SDK 参考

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
  <DashboardPage />           {/* user 及以上 */}
</AuthGuard>

<AuthGuard requiredRole="admin">
  <AdminPage />               {/* 仅 admin */}
</AuthGuard>
```

---

## RBAC 角色层级

```
admin (4) > manager (3) > premium (2) > user (1) > guest (0)
```

---

## 故障排除

### Supabase — "Invalid login credentials"

| 原因 | 解决方案 |
|------|----------|
| 邮箱未验证 | Authentication → Confirm email → **OFF** |
| Site URL 不匹配 | URL Configuration → Site URL → `http://localhost:5191` |
| API Key 格式问题 | 使用 Legacy anon key（`eyJ...` 格式） |

### Google OAuth 配置错误

- JavaScript origins：`http://localhost:5191`（不含路径）
- Redirect URIs：`http://localhost:5191/api/auth/callback/google`
- `NEXTAUTH_URL`：末尾不加 `/`

---

## 路线图

- **Phase 1** ✅ LocalStorage + Neon JWT · useAuth · AuthGuard · RBAC
- **Phase 2** ✅ Supabase Auth · 多 Provider 登录 UI · 注册流程
- **Phase 3** ✅ Google OAuth
- **Phase 3** 🔜 Naver / Kakao OAuth
- **Phase 4** 🔜 多 Provider 账号关联 · AI Agent 认证

---

*NextPlatform · nextplatform.net*
