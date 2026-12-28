import { PERMISSIONS } from '@/security/permissions'

/** Answers like the BFF would, with a user who may see everything. */
export function createSampleAuthApi() {
  return {
    getSession: async () => ({ initials: 'TD', permissions: Object.values(PERMISSIONS) }),
  }
}
