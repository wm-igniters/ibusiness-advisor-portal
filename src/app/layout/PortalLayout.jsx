import { Outlet } from 'react-router'
import { MainNav } from './MainNav'
import { TopBar } from './TopBar'

export function PortalLayout() {
  return (
    <>
      <TopBar />
      <MainNav />
      <Outlet />
    </>
  )
}
