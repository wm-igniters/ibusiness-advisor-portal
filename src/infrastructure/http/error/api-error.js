/** Each kind has a message under "errors" in the common translations. */
export const ERROR_KINDS = Object.freeze({
  BAD_REQUEST: 'badRequest',
  UNAUTHENTICATED: 'unauthenticated',
  FORBIDDEN: 'forbidden',
  NOT_FOUND: 'notFound',
  CONFLICT: 'conflict',
  VALIDATION: 'validation',
  RATE_LIMITED: 'rateLimited',
  SERVER: 'server',
  NETWORK: 'network',
  CANCELLED: 'cancelled',
  UNKNOWN: 'unknown',
})

export class ApiError extends Error {
  /** @param {{ kind: string, status?: number, data?: unknown, requestId?: string, cause?: unknown }} details */
  constructor({ kind, status, data, requestId, cause }) {
    super(`API error: ${kind}${status ? ` (${status})` : ''}`, { cause })
    this.name = 'ApiError'
    this.kind = kind
    this.status = status
    /** Response body, for features that show field-level messages. */
    this.data = data
    this.requestId = requestId
  }
}
