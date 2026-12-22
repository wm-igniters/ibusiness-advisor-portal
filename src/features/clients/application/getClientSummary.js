import { assessPortfolioHealth } from '../domain/portfolioHealth'
import { calculateWealth } from '../domain/wealth'

/** @param {{ clientRepository: import('../domain/ClientRepository').ClientRepository, now?: () => Date }} deps */
export function makeGetClientSummary({ clientRepository, now = () => new Date() }) {
  return async ({ clientId }) => {
    const client = await clientRepository.getById(clientId)
    return {
      client,
      wealth: calculateWealth(client.holdings),
      health: assessPortfolioHealth(client, now()),
    }
  }
}
