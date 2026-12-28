import { ERROR_KINDS } from '@/infrastructure/http/error/api-error'
import { createSession } from '../../domain/entities/session'

/** @returns {import('../../domain/repositories/session-repository').SessionRepository} */
export function createHttpSessionRepository({ authApi }) {
  return {
    async getCurrent() {
      try {
        return createSession(await authApi.getSession())
      } catch (error) {
        if (error?.kind === ERROR_KINDS.UNAUTHENTICATED) return null
        throw error
      }
    },
  }
}
