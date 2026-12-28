import { render } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { createContainer } from '@/app/bootstrap/container'
import { AppProviders } from '@/app/providers/AppProviders'
import { routes } from '@/app/router/router'
import i18n, { initI18n } from '@/infrastructure/i18n/i18n.config'

/** Opens the whole app at an address, on sample data unless a use case is overridden. */
export async function renderApp(path = '/', overrides = {}) {
  if (!i18n.isInitialized) await initI18n({ defaultLanguage: 'en' })
  const dependencies = { ...createContainer({ useSampleData: true }), ...overrides }
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(
    <AppProviders dependencies={dependencies} i18n={i18n}>
      <RouterProvider router={router} />
    </AppProviders>,
  )
  return router
}
