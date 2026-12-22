import { createInMemoryClientRepository, makeGetClientSummary } from '@/features/clients'

/**
 * Composition root: the only place where use cases meet concrete repositories.
 * When an API exists, replace the in-memory repository here.
 */
export function createContainer() {
  const clientRepository = createInMemoryClientRepository()

  return Object.freeze({
    getClientSummary: makeGetClientSummary({ clientRepository }),
  })
}
