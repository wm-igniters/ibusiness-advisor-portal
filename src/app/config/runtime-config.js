import { ENVIRONMENTS } from '../constants/environment.constants'

/** The only file that reads import.meta.env. Values come from .env.<environment> and are public. */
const { VITE_APP_ENV, VITE_USE_SAMPLE_DATA, VITE_MAINTENANCE_MODE } = import.meta.env

export const runtimeConfig = Object.freeze({
  environment: VITE_APP_ENV,
  isProd: VITE_APP_ENV === ENVIRONMENTS.PROD,
  useSampleData: VITE_USE_SAMPLE_DATA === 'true',
  maintenanceMode: VITE_MAINTENANCE_MODE === 'true',
})
