import { Outlet } from 'react-router'
import { GlobalLoader } from '@/shared/components/loaders/GlobalLoader'
import { runtimeConfig } from '../config/runtime-config'
import { MaintenancePage } from '../pages/MaintenancePage'

/** Wraps every page, signed in or not. */
export function AppLayout() {
  if (runtimeConfig.maintenanceMode) return <MaintenancePage />
  return (
    <>
      <GlobalLoader />
      <Outlet />
    </>
  )
}
