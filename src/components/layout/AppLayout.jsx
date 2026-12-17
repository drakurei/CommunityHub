import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import ErrorBoundary from '../common/ErrorBoundary'
import ToastStack from '../common/ToastStack'
import PageLoader from '../common/PageLoader'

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
        {/* L'en-tête reste affiché pendant le chargement d'une page */}
        <ErrorBoundary resetKey={pathname}>
          <Suspense fallback={<PageLoader label="Chargement de la page" />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <ToastStack />
    </div>
  )
}
