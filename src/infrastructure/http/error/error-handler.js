import axios from 'axios'
import { HTTP_CONSTANTS } from '../http.constants'
import { ApiError, ERROR_KINDS } from './api-error'

const kindByStatus = {
  400: ERROR_KINDS.BAD_REQUEST,
  401: ERROR_KINDS.UNAUTHENTICATED,
  403: ERROR_KINDS.FORBIDDEN,
  404: ERROR_KINDS.NOT_FOUND,
  409: ERROR_KINDS.CONFLICT,
  422: ERROR_KINDS.VALIDATION,
  429: ERROR_KINDS.RATE_LIMITED,
}

function kindOf(error) {
  if (axios.isCancel(error)) return ERROR_KINDS.CANCELLED
  if (!axios.isAxiosError(error)) return ERROR_KINDS.UNKNOWN
  const status = error.response?.status
  if (!status) return ERROR_KINDS.NETWORK
  return kindByStatus[status] ?? (status >= 500 ? ERROR_KINDS.SERVER : ERROR_KINDS.UNKNOWN)
}

export function toApiError(error) {
  if (error instanceof ApiError) return error
  return new ApiError({
    kind: kindOf(error),
    status: error?.response?.status,
    data: error?.response?.data,
    requestId: error?.config?.headers?.['X-Request-ID'],
    cause: error,
  })
}

/** Retry policy for queries: only failures that may pass on their own. */
export function shouldRetry(failureCount, error) {
  const transient = error?.kind === ERROR_KINDS.NETWORK || error?.kind === ERROR_KINDS.SERVER
  return transient && failureCount < HTTP_CONSTANTS.RETRY_COUNT
}
