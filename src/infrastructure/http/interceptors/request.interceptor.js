import { CSRF, isStateChanging, readCsrfToken } from '@/security/csrf'

/**
 * Adds a correlation id, and the CSRF token on state-changing requests.
 * Never add OAuth tokens here: the BFF holds them.
 * @param {import('axios').AxiosInstance} client
 */
export function setupRequestInterceptor(client) {
  client.interceptors.request.use((config) => {
    config.headers.set('X-Request-ID', crypto.randomUUID())

    const csrfToken = isStateChanging(config.method) && readCsrfToken()
    if (csrfToken) config.headers.set(CSRF.HEADER, csrfToken)

    return config
  })
}
