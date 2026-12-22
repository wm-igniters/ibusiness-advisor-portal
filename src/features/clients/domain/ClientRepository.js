/**
 * @typedef {object} ClientRepository
 * @property {(id: string) => Promise<import('./Client').Client>} getById rejects with ClientNotFoundError
 */

export class ClientNotFoundError extends Error {
  constructor(id) {
    super(`No client with reference ${id}`)
    this.name = 'ClientNotFoundError'
  }
}
