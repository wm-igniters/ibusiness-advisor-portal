import { Outlet } from 'react-router'
import { MainNav } from './MainNav'
import { TopBar } from './TopBar'

export function DashboardLayout() {
  return (
    <>
      <TopBar />
      <MainNav />
      <Outlet />
    </>
  )
}
