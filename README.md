# NextAuth

> **Build Authentication in Minutes**

A modular authentication platform for Vibe Coders. Choose your provider and go live instantly — without rewriting a single component.

**Available in:** [한국어](README.ko.md) · [日本語](README.ja.md) · [中文](README.zh.md)

---

## Features

- **One-line provider switch** — change `VITE_AUTH_PROVIDER` and everything works
- **Unified API** — `useAuth()`, `AuthGuard`, `AuthProvider` work the same across all providers
- **Multi-provider login UI** — users can choose Neon or Supabase on the login screen
- **Google OAuth** — works via Supabase SDK or Neon server-side flow
- **RBAC** — 5-level role hierarchy out of the box
- **Production-ready** — JWT + bcrypt for Neon, Supabase Auth for managed auth

---

## Supported Providers

| Provider | Status | Best For | Requires |
|----------|--------|----------|----------|
| `local` | ✅ Phase 1 | Hackathons, prototypes | Nothing |
| `neon` | ✅ Phase 1 | SaaS, production | Neon account |
| `supabase` | ✅ Phase 2 | MVP, managed auth | Supabase account |
| `google` | ✅ Phase 3 | B2B, AI services | Google Cloud Console |
| `naver` | 🔜 Phase 3 | Korean B2C | Naver Developers |
| `kakao` | 🔜 Phase 3 | Mobile, community | Kakao Developers |

---

## Internationalization (i18n)

The app UI supports 4 languages. The language switcher appears in two places:

- **Login page** — pill buttons at the top of the card
- **Navbar** — compact buttons on the right side (visible after login)

| Code | Language |
|------|----------|
| `EN` | English (default) |
| `KO` | 한국어 |
| `JA` | 日本語 |
| `ZH` | 中文 |

The selected language is saved in `localStorage` and persists across page reloads.

All UI text is defined in [`src/i18n/translations.ts`](src/i18n/translations.ts) — add a new `Lang` entry there to support additional languages.

```tsx
// Access translations anywhere in the app
const { t, lang, setLang } = useI18n()

<h1>{t('dashboardTitle')}</h1>
<button onClick={() => setLang('ja')}>日本語</button>
```

---

## Quick Start

```bash
git clone https://github.com/junsang-dong/nextauth.git
cd nextauth
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:5191`. Log in with `admin@test.com / admin` (LocalStorage mode).

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the values for your chosen provider.

### Phase 1 — LocalStorage (no setup required)

```env
VITE_AUTH_PROVIDER=local
```

### Phase 1 — Vercel + Neon

```env
VITE_AUTH_PROVIDER=neon
DATABASE_URL=postgresql://user:pass@ep-xxxx.neon.tech/neondb?sslmode=require
JWT_SECRET=<random-string-32-chars-minimum>
NEXTAUTH_URL=http://localhost:5191
```

Run the migration after setting `DATABASE_URL`:

```bash
npx tsx scripts/migrate.ts
```

### Phase 2 — Supabase

```env
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

> Use the **Legacy anon key** (`eyJ...` format) from  
> Project Settings → API Keys → Legacy anon, service_role API keys

**Required Supabase dashboard settings:**

```
Authentication → Sign In / Providers → Confirm email → OFF  (for dev)
Authentication → URL Configuration → Site URL → http://localhost:5191
Authentication → URL Configuration → Redirect URLs → http://localhost:5191/**
```

### Phase 3 — Google OAuth

```env
GOOGLE_CLIENT_ID=123456789-xxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxxxxxxxxxxxxxxxxxxxxxx
NEXTAUTH_URL=http://localhost:5191
```

**Google Cloud Console setup:**

1. API & Services → Credentials → Create OAuth 2.0 Client ID
2. Authorized JavaScript origins: `http://localhost:5191`
3. Authorized redirect URIs: `http://localhost:5191/api/auth/callback/google`

---

## Dev Server

```bash
npm run dev        # Vite (5191) + API server (5192) concurrently
npm run dev:app    # Vite only
npm run dev:api    # API server only
```

| Port | Role |
|------|------|
| `5191` | React app (Vite) |
| `5192` | Local API server (Express → Neon DB) |

Vite automatically proxies all `/api/*` requests to port 5192.

---

## SDK Reference

### AuthProvider

```tsx
// main.tsx
const providers = {
  neon: new NeonAuthProvider(),
  supabase: new SupabaseAuthProvider(),   // auto-registered when VITE_SUPABASE_URL is set
}

<AuthProvider providers={providers} defaultProvider="neon">
  <App />
</AuthProvider>
```

### useAuth Hook

```tsx
const {
  user,              // User | null
  isAuthenticated,   // boolean
  activeProvider,    // currently selected provider key
  login,             // (credentials, providerKey?) => Promise<void>
  logout,            // () => Promise<void>
  register,          // (credentials) => Promise<{ message }>
  loginWithOAuth,    // ('google' | 'naver' | 'kakao') => Promise<void>
  hasRole,           // (role) => boolean
  canAccess,         // (path) => boolean
} = useAuth()
```

### AuthGuard

```tsx
// Requires login (user role or above)
<AuthGuard>
  <DashboardPage />
</AuthGuard>

// Requires admin role
<AuthGuard requiredRole="admin">
  <AdminPage />
</AuthGuard>
```

### Google Login Button

```tsx
const { loginWithOAuth } = useAuth()

<button onClick={() => loginWithOAuth('google')}>
  Sign in with Google
</button>
```

---

## RBAC

```
admin (4) > manager (3) > premium (2) > user (1) > guest (0)
```

Higher roles inherit all permissions from lower roles.

| Role | Default Access |
|------|---------------|
| `guest` | Public pages only |
| `user` | Dashboard, basic features |
| `premium` | user + premium features |
| `manager` | premium + team management |
| `admin` | Full access + admin panel |

Route permission map (editable in `src/rbac/permissions.ts`):

```typescript
'/dashboard' → 'user'
'/premium'   → 'premium'
'/manager'   → 'manager'
'/admin'     → 'admin'
```

---

## API Endpoints (Neon Provider)

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/auth/register` | Sign up (bcrypt hashed password) |
| `POST` | `/api/auth/login` | Sign in → issues JWT cookie |
| `POST` | `/api/auth/logout` | Sign out (clears cookie) |
| `GET` | `/api/auth/me` | Get current user info |
| `GET` | `/api/auth/google` | Start Google OAuth flow |
| `GET` | `/api/auth/callback/google` | Handle Google OAuth callback |

---

## i18n File Structure

```
src/i18n/
├── translations.ts    # All text strings for EN / KO / JA / ZH
├── I18nProvider.tsx   # React Context — wraps the entire app
└── useI18n.ts         # Hook: t(), lang, setLang
```

---

## Directory Structure

```
nextauth/
├── src/
│   ├── i18n/
│   │   ├── translations.ts      # EN / KO / JA / ZH strings
│   │   ├── I18nProvider.tsx     # Language context + localStorage persistence
│   │   └── useI18n.ts           # useI18n() hook
│   ├── core/
│   │   ├── types.ts             # User, IAuthProvider, AuthContextValue
│   │   ├── AuthProvider.tsx     # React Context (multi-provider)
│   │   ├── AuthGuard.tsx        # Route protection component
│   │   └── useAuth.ts           # Shared hook
│   ├── providers/
│   │   ├── LocalAuthProvider.ts
│   │   ├── NeonAuthProvider.ts
│   │   └── SupabaseAuthProvider.ts
│   ├── rbac/
│   │   ├── roles.ts             # Role hierarchy
│   │   └── permissions.ts       # Route-level permissions
│   ├── config/
│   │   └── auth.config.ts       # VITE_AUTH_PROVIDER setting
│   ├── components/
│   │   ├── Navbar.tsx
│   │   └── RoleBadge.tsx
│   └── pages/
│       ├── LoginPage.tsx        # Provider selector + social login
│       ├── DashboardPage.tsx
│       └── AdminPage.tsx
├── api/
│   └── auth/
│       ├── register.ts
│       ├── login.ts
│       ├── logout.ts
│       ├── me.ts
│       ├── google.ts            # Google OAuth initiation
│       └── callback/
│           └── google.ts        # Google OAuth callback
├── scripts/
│   └── migrate.ts               # Neon DB column migration
├── examples/
│   ├── localstorage-demo/
│   └── neon-demo/
├── api-dev-server.ts            # Local Express API server
├── vercel.json
└── .env.example
```

---

## Troubleshooting

### Supabase — "Invalid login credentials"

**Cause A: Email not confirmed**  
Go to Authentication → Sign In / Providers → turn **Confirm email OFF**.  
This only affects new signups — existing unconfirmed accounts must be confirmed manually or re-registered.

**Cause B: Site URL mismatch**  
Set `Authentication → URL Configuration → Site URL` to `http://localhost:5191`.  
Also add `http://localhost:5191/**` to Additional Redirect URLs.

**Cause C: Wrong API key format**  
The new `sb_publishable_...` format may not work with all SDK versions.  
Use the **Legacy anon key** (`eyJ...`) from  
Project Settings → API Keys → "Legacy anon, service_role API keys" tab.

---

### Neon — 500 error / "column does not exist"

Your `users` table is missing the `role` column. Run the migration:

```bash
npx tsx scripts/migrate.ts
```

---

### API returns TypeScript source instead of JSON

Vite cannot run Vercel Serverless Functions directly.  
Always use `npm run dev` (not `vite` alone) — it starts both Vite and the local Express API server concurrently.

---

### Google OAuth — "redirect_uri_mismatch"

The redirect URI registered in Google Cloud Console must exactly match the one in your code.

- Authorized JavaScript origins: `http://localhost:5191` ← **no path**
- Authorized redirect URIs: `http://localhost:5191/api/auth/callback/google` ← **with path**
- `NEXTAUTH_URL` in `.env.local`: `http://localhost:5191` ← **no trailing slash**

---

## Roadmap

- **Phase 1** ✅ LocalStorage + Neon JWT · useAuth · AuthProvider · AuthGuard · RBAC
- **Phase 2** ✅ Supabase Auth · multi-provider login UI · signup flow
- **Phase 3** ✅ Google OAuth (Neon server-side + Supabase SDK)
- **i18n** ✅ EN / KO / JA / ZH language switcher (login page + navbar)
- **Phase 3** 🔜 Naver / Kakao OAuth
- **Phase 4** 🔜 Multi-provider account linking · AI Agent auth

---

*NextPlatform · nextplatform.net*
