import { CUSTOMER_API } from './customer-api.constants'

/** @param {import('axios').AxiosInstance} httpClient */
export function createCustomerApi(httpClient) {
  return {
    async getById(id) {
      const { data } = await httpClient.get(CUSTOMER_API.DETAIL(id))
      return data
    },
  }
}
