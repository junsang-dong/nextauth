import { AuthProviderType } from '../core/types'

export const authConfig: { provider: AuthProviderType } = {
  provider: (import.meta.env.VITE_AUTH_PROVIDER as AuthProviderType) || 'local',
}
