import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'
import { I18nProvider } from './i18n/I18nProvider'
import { AuthProvider } from './core/AuthProvider'
import { LocalAuthProvider } from './providers/LocalAuthProvider'
import { NeonAuthProvider } from './providers/NeonAuthProvider'
import { SupabaseAuthProvider } from './providers/SupabaseAuthProvider'
import { IAuthProvider } from './core/types'

function buildProviders(): Record<string, IAuthProvider> {
  const map: Record<string, IAuthProvider> = {}

  if (import.meta.env.VITE_AUTH_PROVIDER === 'local') {
    map['local'] = new LocalAuthProvider()
    return map
  }

  map['neon'] = new NeonAuthProvider()

  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
  if (import.meta.env.VITE_SUPABASE_URL && supabaseKey) {
    map['supabase'] = new SupabaseAuthProvider()
  }

  return map
}

const providers = buildProviders()
const defaultProvider = Object.keys(providers)[0]

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <I18nProvider>
      <BrowserRouter>
        <AuthProvider providers={providers} defaultProvider={defaultProvider}>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </I18nProvider>
  </React.StrictMode>
)
