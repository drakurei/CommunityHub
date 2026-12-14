import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import ToastStack from '../common/ToastStack'

export default function AppLayout() {
  const { pathname } = useLocation()

  // Chaque nouvelle page commence en haut de l'écran.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="app-shell">
      <a href="#main-content" className="visually-hidden-focusable">
        Aller au contenu
      </a>
      <Header />
      <main id="main-content" className="app-main">
        <Outlet />
      </main>
      <Footer />
      <ToastStack />
    </div>
  )
}
