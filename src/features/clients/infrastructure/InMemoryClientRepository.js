import { createClient } from '../domain/Client'
import { ClientNotFoundError } from '../domain/ClientRepository'
import { buildDemoClients } from './demoClients'

/** @returns {import('../domain/ClientRepository').ClientRepository} */
export function createInMemoryClientRepository(records = buildDemoClients()) {
  const clients = new Map(records.map((record) => [record.id, createClient(record)]))

  return {
    async getById(id) {
      const client = clients.get(id)
      if (!client) throw new ClientNotFoundError(id)
      return client
    },
  }
}
