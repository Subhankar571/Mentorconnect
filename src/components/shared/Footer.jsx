import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200/70 py-10 dark:border-slate-800">
      <div className="section-shell flex flex-col justify-between gap-6 text-sm text-slate-600 dark:text-slate-300 md:flex-row md:items-center">
        <p>© {new Date().getFullYear()} MentorConnect. Build better careers with better guidance.</p>
        <div className="flex gap-4">
          <Link to="/mentors">Mentors</Link>
          <Link to="/dashboard/user">Dashboard</Link>
          <Link to="/booking">Book Session</Link>
        </div>
      </div>
    </footer>
  )
}
