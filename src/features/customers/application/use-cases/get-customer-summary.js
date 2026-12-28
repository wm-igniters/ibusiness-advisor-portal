import { assessPortfolioHealth } from '../../domain/rules/portfolio-health'
import { calculateWealth } from '../../domain/rules/wealth'

/** @param {{ customerRepository: import('../../domain/repositories/customer-repository').CustomerRepository, now?: () => Date }} deps */
export function makeGetCustomerSummary({ customerRepository, now = () => new Date() }) {
  /** @returns {Promise<import('../dto/customer-summary').CustomerSummary>} */
  return async ({ customerId }) => {
    const customer = await customerRepository.getById(customerId)
    return {
      customer,
      wealth: calculateWealth(customer.holdings),
      health: assessPortfolioHealth(customer, now()),
    }
  }
}
