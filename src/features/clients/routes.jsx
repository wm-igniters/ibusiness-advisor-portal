import { PlaceholderPage } from '@/shared/ui/PlaceholderPage'
import { clientMenuItems } from './ui/clientMenuItems'
import { ClientSummaryPage } from './ui/pages/ClientSummaryPage'
import { ClientWorkspace } from './ui/pages/ClientWorkspace'

export const clientRoutes = [
  { path: 'clients', element: <PlaceholderPage title="Clients" /> },
  {
    path: 'clients/:clientId',
    element: <ClientWorkspace />,
    children: [
      { index: true, element: <ClientSummaryPage /> },
      ...clientMenuItems
        .filter((item) => item.path)
        .map(({ path, label }) => ({ path, element: <PlaceholderPage title={label} /> })),
    ],
  },
]
