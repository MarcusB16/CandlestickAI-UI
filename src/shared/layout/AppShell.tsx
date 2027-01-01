import { Outlet } from 'react-router-dom'
import { DemoDataBanner } from './DemoDataBanner'
import { TopNav } from './TopNav'

export function AppShell() {
  return (
    <div className="grid h-screen grid-cols-1 grid-rows-[auto_auto_1fr] overflow-hidden">
      <TopNav />
      <DemoDataBanner />
      <main className="min-h-0 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
