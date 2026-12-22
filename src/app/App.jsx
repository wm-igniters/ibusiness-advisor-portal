import { RouterProvider } from 'react-router'
import { createContainer } from './container'
import { AppProviders } from './providers/AppProviders'
import { router } from './router/router'

const container = createContainer()

export function App() {
  return (
    <AppProviders dependencies={container}>
      <RouterProvider router={router} />
    </AppProviders>
  )
}
