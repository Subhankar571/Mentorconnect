import { Link, NavLink } from 'react-router-dom'
import { Calendar, LayoutDashboard, ShieldCheck, UserRoundSearch } from 'lucide-react'
import { cn } from '../../utils/cn'

const items = [
  { to: '/dashboard/user', icon: LayoutDashboard, label: 'User Dashboard' },
  { to: '/dashboard/admin', icon: ShieldCheck, label: 'Admin Dashboard' },
  { to: '/mentors', icon: UserRoundSearch, label: 'Find Mentors' },
  { to: '/booking', icon: Calendar, label: 'Book Session' },
]

export function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-72 border-r border-slate-200 bg-white px-4 py-6 transition dark:border-slate-800 dark:bg-slate-950 lg:static lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <Link to="/" className="mb-6 block text-lg font-bold">
          MentorConnect
        </Link>
        <div className="space-y-1">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition dark:text-slate-300',
                  isActive && 'bg-brand-100 text-brand-800 dark:bg-brand-500/20 dark:text-brand-100',
                )
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </div>
      </aside>
      {isOpen ? (
        <button className="fixed inset-0 z-40 bg-slate-900/30 lg:hidden" onClick={onClose} aria-label="Close menu" />
      ) : null}
    </>
  )
}
