import { Link } from 'react-router-dom'
import Avatar from '../common/Avatar'
import { getDisplayName, getStatusLabel } from '../../utils/userRoles'

// Une ligne de l'annuaire ; `children` reçoit les actions éventuelles (accepter, écrire…).
export default function MemberRow({ member, isSelf = false, children }) {
  const location = member.city
  return (
    <li className="member-row">
      <Avatar user={member} size={44} />
      <div className="member-row__main">
        <Link to={`/members/${member.id}`} className="member-row__name">
          {getDisplayName(member)}
        </Link>
        <p className="member-row__meta">
          {member.pseudo && <span>@{member.pseudo}</span>}
          <span>{getStatusLabel(member.user_status_id)}</span>
          {location && <span>{location}</span>}
          {isSelf && <span>Vous</span>}
        </p>
      </div>
      {children && <div className="member-row__actions">{children}</div>}
    </li>
  )
}
