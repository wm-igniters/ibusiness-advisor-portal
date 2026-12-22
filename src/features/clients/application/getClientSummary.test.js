import { expect, it } from 'vitest'
import { ClientNotFoundError } from '../domain/ClientRepository'
import { makeGetClientSummary } from './getClientSummary'

const client = {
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

it('combines the client with its wealth and health check', async () => {
  const getClientSummary = makeGetClientSummary({
    clientRepository: { getById: async () => client },
    now: () => new Date(2026, 11, 21),
  })
  const summary = await getClientSummary({ clientId: '1' })
  expect(summary.client).toBe(client)
  expect(summary.wealth.net).toBe(60)
  expect(summary.health.reviewCount).toBe(1)
})

it('lets a missing client surface to the caller', async () => {
  const getClientSummary = makeGetClientSummary({
    clientRepository: { getById: async (id) => { throw new ClientNotFoundError(id) } },
  })
  await expect(getClientSummary({ clientId: 'x' })).rejects.toBeInstanceOf(ClientNotFoundError)
})
