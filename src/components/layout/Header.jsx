import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link, NavLink } from 'react-router-dom'
import { Offcanvas } from 'react-bootstrap'
import { LogOut, Mail, Menu } from 'lucide-react'
import BrandMark from './BrandMark'
import UserMenu from './UserMenu'
import Button from '../common/Button'
import { ADMIN_LINK, PUBLIC_LINKS, WORKSPACE_LINKS } from './navigation'
import { selectCurrentUser, selectIsAdmin, selectIsAuthenticated } from '../../features/auth/authSlice'
import useLogout from '../../hooks/useLogout'

function MobileNav({ show, onClose, isAuthenticated, isAdmin, onLogout }) {
  const workspaceLinks = isAdmin ? [...WORKSPACE_LINKS, ADMIN_LINK] : WORKSPACE_LINKS

  return (
    <Offcanvas show={show} onHide={onClose} placement="end" className="mobile-nav">
      <Offcanvas.Header closeButton closeLabel="Fermer le menu">
        <Offcanvas.Title as="span" className="brand">
          <BrandMark />
          CommunityHub
        </Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <nav aria-label="Navigation mobile">
          <ul className="mobile-nav__list">
            {PUBLIC_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className="main-nav__link" onClick={onClose}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {isAuthenticated ? (
            <>
              <p className="mobile-nav__group-label">Mon espace</p>
              <ul className="mobile-nav__list">
                {workspaceLinks.map((link) => (
                  <li key={link.to}>
                    <NavLink to={link.to} end className="main-nav__link" onClick={onClose}>
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <Button variant="secondary" block className="mt-4" onClick={onLogout}>
                <LogOut size={16} strokeWidth={1.5} aria-hidden="true" />
                Se déconnecter
              </Button>
            </>
          ) : (
            <div className="d-grid gap-2 mt-4">
              <Button to="/register" block onClick={onClose}>
                Rejoindre la communauté
              </Button>
              <Button to="/login" variant="secondary" block onClick={onClose}>
                Se connecter
              </Button>
            </div>
          )}
        </nav>
      </Offcanvas.Body>
    </Offcanvas>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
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
    <header className="site-header">
      <div className="page-container site-header__inner">
        <Link to="/" className="brand">
          <BrandMark />
          CommunityHub
        </Link>

        <nav className="main-nav" aria-label="Navigation principale">
          {PUBLIC_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className="main-nav__link">
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          {isAuthenticated ? (
            <>
              <NavLink to="/messages" className="icon-button header-desktop-only" aria-label="Messages">
                <Mail size={18} strokeWidth={1.5} />
              </NavLink>
              <UserMenu user={user} isAdmin={isAdmin} onLogout={handleLogout} />
            </>
          ) : (
            <>
              <Link to="/login" className="header-link">
                Se connecter
              </Link>
              <Button to="/register" size="sm" className="header-desktop-only">
                Rejoindre
              </Button>
            </>
          )}
          <button
            type="button"
            className="icon-button menu-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Ouvrir le menu"
            aria-expanded={menuOpen}
          >
            <Menu size={18} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <MobileNav
        show={menuOpen}
        onClose={closeMenu}
        isAuthenticated={isAuthenticated}
        isAdmin={isAdmin}
        onLogout={handleLogout}
      />
    </header>
  )
}
