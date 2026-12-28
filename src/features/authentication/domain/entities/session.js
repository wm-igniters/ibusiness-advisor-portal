/**
 * @typedef {object} Session
 * @property {string} initials
 * @property {readonly import('@/security/security-types').Permission[]} permissions
 */

/** @returns {Readonly<Session>} */
export function createSession({ initials, permissions }) {
  return Object.freeze({ initials, permissions: Object.freeze([...permissions]) })
}
