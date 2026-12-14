import { Dropdown } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { ChevronDown, LogOut } from 'lucide-react'
import Avatar from '../common/Avatar'
import { getDisplayName } from '../../utils/userRoles'
import { ADMIN_LINK, WORKSPACE_LINKS } from './navigation'

const MENU_LINKS = WORKSPACE_LINKS.filter((link) => ['/dashboard', '/profile', '/my-skills', '/premium'].includes(link.to))

export default function UserMenu({ user, isAdmin, onLogout }) {
  const links = isAdmin ? [...MENU_LINKS, ADMIN_LINK] : MENU_LINKS

  return (
    <Dropdown align="end" className="user-menu header-desktop-only">
      <Dropdown.Toggle as="button" className="user-menu__toggle" aria-label="Ouvrir le menu du compte">
        <Avatar user={user} size={32} />
        <span className="user-menu__name">{user.pseudo || getDisplayName(user)}</span>
        <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" />
      </Dropdown.Toggle>
      <Dropdown.Menu className="user-menu__panel">
        {links.map(({ to, label, icon: Icon }) => (
          <Dropdown.Item key={to} as={Link} to={to}>
            <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
            {label}
          </Dropdown.Item>
        ))}
        <Dropdown.Divider />
        <Dropdown.Item as="button" onClick={onLogout}>
          <LogOut size={16} strokeWidth={1.5} aria-hidden="true" />
          Se déconnecter
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  )
}
