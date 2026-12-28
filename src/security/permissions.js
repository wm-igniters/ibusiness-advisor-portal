/** Codes must match the ones the BFF returns. Do not translate them. */
export const PERMISSIONS = Object.freeze({
  CUSTOMERS_READ: 'customers:read',
  APPLICATIONS_READ: 'applications:read',
  ADVISERS_READ: 'advisers:read',
  REPORTS_READ: 'reports:read',
})

/**
 * Decides what the interface shows. The BFF must still authorize every request.
 * @param {import('./security-types').SecuritySubject | null | undefined} subject
 * @param {import('./security-types').Permission} permission
 */
export const hasPermission = (subject, permission) =>
  Boolean(subject?.permissions.includes(permission))
