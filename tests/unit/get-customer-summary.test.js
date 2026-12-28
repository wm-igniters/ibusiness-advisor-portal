import { expect, it } from 'vitest'
import { CustomerNotFoundError } from '@/features/customers/domain/repositories/customer-repository'
import { makeGetCustomerSummary } from '@/features/customers/application/use-cases/get-customer-summary'

const customer = {
  id: '1',
  holdings: { investments: 100, pensions: 0, cash: 0, liabilities: 40, protectionCover: 0 },
  portfolio: {
    drift: 0,
    largestHolding: 10,
    charges: { rate: 1, inLineWithPeers: true },
    isaAllowance: { limit: 20_000, used: 0 },
    esgPreference: null,
  },
  factFind: { completedOn: new Date(2026, 11, 10), isCurrent: true },
}

it('combines the customer with its wealth and health check', async () => {
  const getCustomerSummary = makeGetCustomerSummary({
    customerRepository: { getById: async () => customer },
    now: () => new Date(2026, 11, 21),
  })
  const summary = await getCustomerSummary({ customerId: '1' })
  expect(summary.customer).toBe(customer)
  expect(summary.wealth.net).toBe(60)
  expect(summary.health.reviewCount).toBe(1)
})

it('lets a missing customer surface to the caller', async () => {
  const getCustomerSummary = makeGetCustomerSummary({
    customerRepository: { getById: async (id) => { throw new CustomerNotFoundError(id) } },
  })
  await expect(getCustomerSummary({ customerId: 'x' })).rejects.toBeInstanceOf(CustomerNotFoundError)
})
