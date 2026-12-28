import { AUTH_API } from './auth-api.constants'

/** @param {import('axios').AxiosInstance} httpClient */
export function createAuthApi(httpClient) {
  return {
    async getSession() {
      const { data } = await httpClient.get(AUTH_API.SESSION)
      return data
    },
  }
}
