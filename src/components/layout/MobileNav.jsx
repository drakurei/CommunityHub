import { NavLink } from 'react-router-dom'
import { Offcanvas } from 'react-bootstrap'
import { ArrowUpRight, LogOut } from 'lucide-react'
import BrandMark from './BrandMark'
import Button from '../common/Button'
import Avatar from '../common/Avatar'
import { ADMIN_LINK, PUBLIC_LINKS, WORKSPACE_LINKS } from './navigation'
import { getDisplayName } from '../../utils/userRoles'

export default function MobileNav({ show, onClose, user, isAuthenticated, isAdmin, onLogout }) {
  const workspaceLinks = isAdmin ? [...WORKSPACE_LINKS, ADMIN_LINK] : WORKSPACE_LINKS

  return (
    <Offcanvas show={show} onHide={onClose} placement="end" className="mobile-nav">
      <Offcanvas.Header closeButton closeLabel="Fermer le menu">
        <Offcanvas.Title as="span" className="brand">
          <BrandMark />
          CommunityHub
        </Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body className="mobile-nav__body">
        <nav aria-label="Navigation mobile">
          <ul className="mobile-nav__primary">
            {PUBLIC_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className="mobile-nav__big-link" onClick={onClose}>
                  {link.label}
                  <ArrowUpRight size={22} strokeWidth={1.75} aria-hidden="true" />
                </NavLink>
              </li>
            ))}
          </ul>

          {isAuthenticated && (
            <>
              <div className="mobile-nav__account">
                <Avatar user={user} size={40} />
                <div>
                  <p className="mobile-nav__account-name">{getDisplayName(user)}</p>
                  <p className="mobile-nav__account-meta">@{user?.pseudo}</p>
                </div>
              </div>
              <ul className="mobile-nav__list">
                {workspaceLinks.map(({ to, label, icon: Icon }) => (
                  <li key={to}>
                    <NavLink to={to} end className="mobile-nav__link" onClick={onClose}>
                      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </>
          )}
        </nav>

        <div className="mobile-nav__footer">
          {isAuthenticated ? (
            <Button variant="secondary" block onClick={onLogout}>
              <LogOut size={16} strokeWidth={1.75} aria-hidden="true" />
              Se déconnecter
            </Button>
          ) : (
            <>
              <Button to="/register" block onClick={onClose}>
                Rejoindre la communauté
              </Button>
              <Button to="/login" variant="secondary" block onClick={onClose}>
                Se connecter
              </Button>
            </>
          )}
        </div>
      </Offcanvas.Body>
    </Offcanvas>
  )
}
