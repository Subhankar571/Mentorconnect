import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { PageTransition } from '../components/shared/PageTransition'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'

export function LoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.email.includes('@')) nextErrors.email = 'Enter a valid email'
    if (form.password.length < 6) nextErrors.password = 'Password must be at least 6 characters'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    toast.success('Welcome back!')
    navigate('/dashboard/user')
  }

  return (
    <PageTransition>
      <section className="section-shell py-16">
        <Card className="mx-auto max-w-md p-6 sm:p-8">
          <h1 className="text-2xl font-bold">Login</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">Access your mentorship dashboard.</p>
          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <Input
              label="Email"
              type="email"
              value={form.email}
              error={errors.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            />
            <Input
              label="Password"
              type="password"
              value={form.password}
              error={errors.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            />
            <Button className="w-full" type="submit">
              Login
            </Button>
          </form>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
            New here?{' '}
            <Link className="font-semibold text-brand-600" to="/signup">
              Create account
            </Link>
          </p>
        </Card>
      </section>
    </PageTransition>
  )
}
