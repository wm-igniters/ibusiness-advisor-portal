/** Paths are relative to /clients/:clientId; an empty path is the summary itself. */
export const clientMenuItems = [
  { path: 'advisor-view', label: 'Advisor View', icon: 'home' },
  { path: 'advisory-assistant', label: 'Advisory Assistant', icon: 'sparkle', isNew: true },
  { path: '', label: 'Client summary' },
  { path: 'salesforce', label: 'Salesforce', external: true },
  { path: 'tracking', label: 'Client tracking' },
  { path: 'business-manager', label: 'Business managerr' },
  { path: 'cyc-manager', label: 'CYC manager' },
  { path: 'new-illustration', label: 'New illustration' },
  { path: 'suitability-letter', label: 'Suitability letter' },
  { path: 'send-letter', label: 'Send letter' },
  { path: 'record-management', label: 'Record management' },
  { path: 'contact', label: 'Client contact' },
  { path: 'reports', label: 'Client reports' },
]
