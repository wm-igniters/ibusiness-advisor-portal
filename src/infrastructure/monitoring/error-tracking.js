import { logger } from './logger'

/** The one place to connect an error tracking service. Until then errors go to the console. */
export function trackError(error, context = {}) {
  logger.error(error?.message ?? 'Unknown error', { ...context, error })
}
