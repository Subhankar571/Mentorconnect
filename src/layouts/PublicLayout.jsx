import { Outlet } from 'react-router-dom'
import { Navbar } from '../components/shared/Navbar'
import { Footer } from '../components/shared/Footer'

export function PublicLayout() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
