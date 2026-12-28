/** Paths are relative to /customers/:customerId; an empty path is the summary itself. */
export const customerMenuItems = [
  { path: 'advisor-view', labelKey: 'menu.advisorView', icon: 'home' },
  { path: 'advisory-assistant', labelKey: 'menu.advisoryAssistant', icon: 'sparkle', isNew: true },
  { path: '', labelKey: 'menu.summary' },
  { path: 'salesforce', labelKey: 'menu.salesforce', external: true },
  { path: 'tracking', labelKey: 'menu.tracking' },
  { path: 'business-manager', labelKey: 'menu.businessManager' },
  { path: 'cyc-manager', labelKey: 'menu.cycManager' },
  { path: 'new-illustration', labelKey: 'menu.newIllustration' },
  { path: 'suitability-letter', labelKey: 'menu.suitabilityLetter' },
  { path: 'send-letter', labelKey: 'menu.sendLetter' },
  { path: 'record-management', labelKey: 'menu.recordManagement' },
  { path: 'contact', labelKey: 'menu.contact' },
  { path: 'reports', labelKey: 'menu.reports' },
]
