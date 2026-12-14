import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link, NavLink } from 'react-router-dom'
import { Mail, Menu } from 'lucide-react'
import BrandMark from './BrandMark'
import MainNav from './MainNav'
import MobileNav from './MobileNav'
import UserMenu from './UserMenu'
import Button from '../common/Button'
import { selectCurrentUser, selectIsAdmin, selectIsAuthenticated } from '../../features/auth/authSlice'
import useLogout from '../../hooks/useLogout'
import useScrolled from '../../hooks/useScrolled'

// En-tête flottant : une barre arrondie qui se densifie quand la page défile.
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrolled()
  const user = useSelector(selectCurrentUser)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const isAdmin = useSelector(selectIsAdmin)
  const logout = useLogout()

  const closeMenu = () => setMenuOpen(false)

  const handleLogout = () => {
    closeMenu()
    logout()
  }

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <div className="page-container">
        <div className="site-header__bar">
          <Link to="/" className="brand">
            <BrandMark />
            CommunityHub
          </Link>

          <MainNav />

          <div className="header-actions">
            {isAuthenticated ? (
              <>
                <NavLink to="/messages" className="header-icon header-desktop-only" aria-label="Messages">
                  <Mail size={18} strokeWidth={1.75} />
                </NavLink>
                <UserMenu user={user} isAdmin={isAdmin} onLogout={handleLogout} />
              </>
            ) : (
              <>
                <Link to="/login" className="header-link header-desktop-only">
                  Se connecter
                </Link>
                <Button to="/register" size="sm" className="header-cta">
                  Rejoindre
                </Button>
              </>
            )}
            <button
              type="button"
              className="header-icon menu-toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={menuOpen}
            >
              <Menu size={20} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>

      <MobileNav
        show={menuOpen}
        onClose={closeMenu}
        user={user}
        isAuthenticated={isAuthenticated}
        isAdmin={isAdmin}
        onLogout={handleLogout}
      />
    </header>
  )
}
