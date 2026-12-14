import { Fragment } from 'react'
import { useSelector } from 'react-redux'
import { NavLink, Outlet } from 'react-router-dom'
import { selectIsAdmin } from '../../features/auth/authSlice'
import { ADMIN_LINK, WORKSPACE_LINKS } from './navigation'

const GROUPS = [
  { label: 'Mon espace', paths: ['/dashboard', '/messages', '/contacts', '/profile'] },
  { label: 'Partager', paths: ['/my-skills', '/events/create', '/premium'] },
]

function SideLink({ link }) {
  const Icon = link.icon
  return (
    <NavLink to={link.to} end className="side-link">
      <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
      {link.label}
    </NavLink>
  )
}

// Mise en page des pages connectées : barre latérale + contenu.
export default function WorkspaceLayout() {
  const isAdmin = useSelector(selectIsAdmin)

  return (
    <div className="page-container workspace">
      <nav className="workspace__nav" aria-label="Mon espace">
        {GROUPS.map((group) => (
          <Fragment key={group.label}>
            <p className="workspace__nav-label">{group.label}</p>
            {WORKSPACE_LINKS.filter((link) => group.paths.includes(link.to)).map((link) => (
              <SideLink key={link.to} link={link} />
            ))}
          </Fragment>
        ))}
        {isAdmin && (
          <>
            <p className="workspace__nav-label">Administration</p>
            <SideLink link={ADMIN_LINK} />
          </>
        )}
      </nav>
      <div className="workspace__content">
        <Outlet />
      </div>
    </div>
  )
}
