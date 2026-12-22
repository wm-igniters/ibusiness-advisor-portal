import { createBrowserRouter, Navigate } from 'react-router'
import { clientRoutes } from '@/features/clients'
import { PlaceholderPage } from '@/shared/ui/PlaceholderPage'
import { mainNavItems } from '../layout/mainNavItems'
import { PortalLayout } from '../layout/PortalLayout'

// The landing page is this client's summary until there is a dashboard or a
// "last opened client" to send the adviser to.
const LANDING_CLIENT_ID = '4984049'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PortalLayout />,
    children: [
      { index: true, element: <Navigate to={`/clients/${LANDING_CLIENT_ID}`} replace /> },
      ...clientRoutes,
      ...mainNavItems
        .filter((item) => item.placeholder)
        .map(({ to, label }) => ({ path: to, element: <PlaceholderPage title={label} /> })),
      {
        path: '*',
        element: <PlaceholderPage title="Page not found" message="Check the address, or use the menu above." />,
      },
    ],
  },
])
