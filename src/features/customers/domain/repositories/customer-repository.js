/**
 * @typedef {object} CustomerRepository
 * @property {(id: string) => Promise<import('../entities/customer').Customer>} getById rejects with CustomerNotFoundError
 */

export class CustomerNotFoundError extends Error {
  constructor(id) {
    super(`No customer with reference ${id}`)
    this.name = 'CustomerNotFoundError'
  }
}
