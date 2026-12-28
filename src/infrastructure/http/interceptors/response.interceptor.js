import { logger } from '@/infrastructure/monitoring/logger'
import { ERROR_KINDS } from '../error/api-error'
import { toApiError } from '../error/error-handler'
import { notifySessionExpired } from '../session-expiry'

/**
 * Turns every failure into an ApiError and reports an ended session.
 * AuthProvider decides what a 401 means for the user, so nothing redirects here.
 * @param {import('axios').AxiosInstance} client
 */
export function setupResponseInterceptor(client) {
  client.interceptors.response.use(
    (response) => response,
    (error) => {
      const apiError = toApiError(error)
      if (apiError.kind === ERROR_KINDS.UNAUTHENTICATED) notifySessionExpired()
      if (apiError.kind === ERROR_KINDS.SERVER) {
        logger.error('Request failed', { status: apiError.status, requestId: apiError.requestId })
      }
      return Promise.reject(apiError)
    },
  )
}
