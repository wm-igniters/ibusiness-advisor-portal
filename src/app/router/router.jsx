import { createBrowserRouter, Navigate } from 'react-router'
import { AdvisersPage } from '@/features/advisers'
import { ApplicationsPage } from '@/features/applications'
import { LoginPage } from '@/features/authentication'
import {
  CustomerSectionPage,
  CustomersPage,
  CustomerSummaryPage,
  CustomerWorkspace,
  customerMenuItems,
} from '@/features/customers'
import { DashboardPage } from '@/features/dashboard'
import { ReportsPage } from '@/features/reports'
import { PERMISSIONS } from '@/security/permissions'
import { ROUTES } from '../constants/route.constants'
import { AppLayout } from '../layouts/AppLayout'
import { AuthLayout } from '../layouts/AuthLayout'
import { DashboardLayout } from '../layouts/DashboardLayout'
import { ErrorPage } from '../pages/ErrorPage'
import { ForbiddenPage } from '../pages/ForbiddenPage'
import { MaintenancePage } from '../pages/MaintenancePage'
import { MenuItemPage } from '../pages/MenuItemPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { UnauthorizedPage } from '../pages/UnauthorizedPage'
import { ProtectedRoute } from './protected-route'
import { LANDING_PATH, mainNavItems } from './routes'

const guarded = (permission, children) => ({
  element: <ProtectedRoute permission={permission} />,
  children,
})

/** Exported apart from the router so that tests can open the app at any address. */
export const routes = [
  {
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: ROUTES.LOGIN, element: <LoginPage /> },
          { path: ROUTES.UNAUTHORIZED, element: <UnauthorizedPage /> },
          { path: ROUTES.MAINTENANCE, element: <MaintenancePage /> },
        ],
      },
      guarded(undefined, [
        {
          element: <DashboardLayout />,
          children: [
            { path: ROUTES.HOME, element: <Navigate to={LANDING_PATH} replace /> },
            { path: ROUTES.DASHBOARD, element: <DashboardPage /> },
            guarded(PERMISSIONS.CUSTOMERS_READ, [
              { path: ROUTES.CUSTOMERS, element: <CustomersPage /> },
              {
                path: `${ROUTES.CUSTOMERS}/:customerId`,
                element: <CustomerWorkspace />,
                children: [
                  { index: true, element: <CustomerSummaryPage /> },
                  ...customerMenuItems
                    .filter(({ path }) => path)
                    .map(({ path, labelKey }) => ({
                      path,
                      element: <CustomerSectionPage labelKey={labelKey} />,
                    })),
                ],
              },
            ]),
            guarded(PERMISSIONS.APPLICATIONS_READ, [
              { path: ROUTES.APPLICATIONS, element: <ApplicationsPage /> },
            ]),
            guarded(PERMISSIONS.ADVISERS_READ, [{ path: ROUTES.ADVISERS, element: <AdvisersPage /> }]),
            guarded(PERMISSIONS.REPORTS_READ, [{ path: ROUTES.REPORTS, element: <ReportsPage /> }]),
            ...mainNavItems
              .filter(({ notBuilt }) => notBuilt)
              .map(({ to, labelKey }) => ({ path: to, element: <MenuItemPage labelKey={labelKey} /> })),
            { path: ROUTES.FORBIDDEN, element: <ForbiddenPage /> },
            { path: '*', element: <NotFoundPage /> },
          ],
        },
      ]),
    ],
  },
]

export const router = createBrowserRouter(routes)
