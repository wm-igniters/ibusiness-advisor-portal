import {
  AUTH_API,
  createAuthApi,
  createHttpSessionRepository,
  createSampleAuthApi,
  makeGetSession,
} from '@/features/authentication'
import {
  createCustomerApi,
  createHttpCustomerRepository,
  createSampleCustomerApi,
  makeGetCustomerSummary,
} from '@/features/customers'
import { HTTP_CONSTANTS } from '@/infrastructure/http/http.constants'

/**
 * Composition root: the only place where use cases meet concrete APIs.
 * @param {{ httpClient: import('axios').AxiosInstance, useSampleData: boolean }} options
 */
export function createContainer({ httpClient, useSampleData }) {
  const authApi = useSampleData ? createSampleAuthApi() : createAuthApi(httpClient)
  const customerApi = useSampleData ? createSampleCustomerApi() : createCustomerApi(httpClient)

  return Object.freeze({
    getSession: makeGetSession({ sessionRepository: createHttpSessionRepository({ authApi }) }),
    getCustomerSummary: makeGetCustomerSummary({
      customerRepository: createHttpCustomerRepository({ customerApi }),
    }),
    signInUrl: useSampleData ? null : `${HTTP_CONSTANTS.BASE_URL}${AUTH_API.LOGIN}`,
  })
}
