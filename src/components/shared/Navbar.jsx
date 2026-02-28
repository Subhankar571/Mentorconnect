import { Link, NavLink } from 'react-router-dom'
import { Menu, Rocket } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ThemeToggle } from './ThemeToggle'
import { Button } from '../ui/Button'
import { cn } from '../../utils/cn'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/mentors', label: 'Mentors' },
  { to: '/booking', label: 'Booking' },
  { to: '/dashboard/user', label: 'Dashboard' },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/75 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/70">
      <div className="section-shell flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-slate-900 dark:text-white">
          <span className="rounded-xl bg-gradient-to-r from-brand-500 to-emerald-400 p-2 text-white">
            <Rocket className="h-4 w-4" />
          </span>
          <span className="text-lg font-bold tracking-tight">MentorConnect</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white',
                  isActive && 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Link to="/login">
            <Button variant="secondary">Login</Button>
          </Link>
          <Link to="/signup">
            <Button>Get Started</Button>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          className="rounded-lg border border-slate-200 p-2 md:hidden dark:border-slate-800"
          aria-label="Toggle mobile menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {isOpen ? (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="section-shell pb-4 md:hidden"
        >
          <div className="glass space-y-2 rounded-2xl p-3">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                {item.label}
              </NavLink>
            ))}
            <div className="flex items-center gap-2 pt-2">
              <ThemeToggle />
              <Link to="/login" className="flex-1">
                <Button variant="secondary" className="w-full">
                  Login
                </Button>
              </Link>
              <Link to="/signup" className="flex-1">
                <Button className="w-full">Signup</Button>
              </Link>
            </div>
          </div>
        </motion.div>
      ) : null}
    </header>
  )
}
