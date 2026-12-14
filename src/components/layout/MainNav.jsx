import { NavLink } from 'react-router-dom'
import { motion } from 'motion/react'
import { PUBLIC_LINKS } from './navigation'

// Navigation principale : la pastille de la page active glisse d'un lien à l'autre.
export default function MainNav() {
  return (
    <nav className="main-nav" aria-label="Navigation principale">
      {PUBLIC_LINKS.map((link) => (
        <NavLink key={link.to} to={link.to} className="main-nav__link">
          {({ isActive }) => (
            <>
              {isActive && (
                <motion.span
                  layoutId="main-nav-pill"
                  className="main-nav__pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                />
              )}
              <span className="main-nav__label">{link.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
