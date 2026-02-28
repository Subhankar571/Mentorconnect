import { Outlet } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { useState } from 'react'
import { Sidebar } from '../components/shared/Sidebar'
import { ProfileDropdown } from '../components/shared/ProfileDropdown'
import { ThemeToggle } from '../components/shared/ThemeToggle'

export function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="flex-1">
        <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80 sm:px-6">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <button
              className="rounded-lg border border-slate-200 p-2 lg:hidden dark:border-slate-700"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="hidden text-lg font-bold sm:block">MentorConnect Dashboard</h1>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <ProfileDropdown />
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-7xl p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
