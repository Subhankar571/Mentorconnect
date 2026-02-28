import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'

export function NotFoundPage() {
  return (
    <section className="section-shell flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="text-5xl font-extrabold">404</h1>
      <p className="mt-3 text-slate-600 dark:text-slate-300">The page you requested does not exist.</p>
      <Link to="/" className="mt-5">
        <Button>Back to Home</Button>
      </Link>
    </section>
  )
}
