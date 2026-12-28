import { PERMISSIONS } from '@/security/permissions'
import { ROUTES } from '../constants/route.constants'

// The landing page is this customer's summary until there is a dashboard or a
// "last opened customer" to send the adviser to.
export const LANDING_PATH = `${ROUTES.CUSTOMERS}/4984049`

/** Labels are keys in the common translations. */
export const mainNavItems = [
  { to: ROUTES.HOME, labelKey: 'nav.home', end: true },
  { to: ROUTES.CUSTOMERS, labelKey: 'nav.clients', hasMenu: true, permission: PERMISSIONS.CUSTOMERS_READ },
  { to: ROUTES.CLIENT_CONTACT, labelKey: 'nav.clientContact', notBuilt: true },
  { to: ROUTES.BUSINESS_MANAGER, labelKey: 'nav.businessManager', notBuilt: true },
  { to: ROUTES.ADVICE_SET_STATUS, labelKey: 'nav.adviceSetStatus', notBuilt: true },
  { to: ROUTES.WORKFLOW_MANAGER, labelKey: 'nav.workflowManager', notBuilt: true },
  { to: ROUTES.CLIENT_ACCESS, labelKey: 'nav.clientAccess', notBuilt: true },
]
