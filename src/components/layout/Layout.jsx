import { Outlet, useLocation } from 'react-router-dom'
import Navigation from './Navigation'
import Footer from './Footer'

export default function Layout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <>
      <Navigation />
      <main className={`page-main ${isHome ? 'page-main--home' : ''}`}>
        <Outlet />
      </main>
      {!isHome && <Footer />}
    </>
  )
}
