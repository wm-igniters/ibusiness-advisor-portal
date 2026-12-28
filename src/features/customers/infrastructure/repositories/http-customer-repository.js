import { ERROR_KINDS } from '@/infrastructure/http/error/api-error'
import { CustomerNotFoundError } from '../../domain/repositories/customer-repository'
import { toCustomer } from '../mappers/customer.mapper'

/** @returns {import('../../domain/repositories/customer-repository').CustomerRepository} */
export function createHttpCustomerRepository({ customerApi }) {
  return {
    async getById(id) {
      try {
        return toCustomer(await customerApi.getById(id))
      } catch (error) {
        if (error?.kind === ERROR_KINDS.NOT_FOUND) throw new CustomerNotFoundError(id)
        throw error
      }
    },
  }
}
