import { createContext, use } from 'react'

export const AuthContext = createContext(null)

/** @returns {{ status: string, session: import('../../domain/entities/session').Session | null, signInUrl: string | null, retry: () => void }} */
export function useAuth() {
  const auth = use(AuthContext)
  if (!auth) throw new Error('useAuth must be used inside <AuthProvider>')
  return auth
}
