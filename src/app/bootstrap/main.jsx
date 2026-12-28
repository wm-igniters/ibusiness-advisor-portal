import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { httpClient } from '@/infrastructure/http/axios-instance'
import i18n, { initI18n } from '@/infrastructure/i18n/i18n.config'
import { trackError } from '@/infrastructure/monitoring/error-tracking'
import '@/styles/global.css'
import { runtimeConfig } from '../config/runtime-config'
import { APP_CONSTANTS } from '../constants/app.constants'
import { AppProviders } from '../providers/AppProviders'
import { router } from '../router/router'
import { createContainer } from './container'

// Tells the tabs apart when several environments are open.
if (!runtimeConfig.isProd) document.title = `[${runtimeConfig.environment}] ${document.title}`

const container = createContainer({ httpClient, useSampleData: runtimeConfig.useSampleData })

// Wait for the chosen language, so the page does not start in English and then switch.
await initI18n({ defaultLanguage: APP_CONSTANTS.DEFAULT_LANGUAGE }).catch(trackError)

createRoot(document.getElementById('root'), {
  onUncaughtError: (error) => trackError(error),
}).render(
  <StrictMode>
    <AppProviders dependencies={container} i18n={i18n}>
      <RouterProvider router={router} />
    </AppProviders>
  </StrictMode>,
)
