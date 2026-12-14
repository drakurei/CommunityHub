import { Link } from 'react-router-dom'
import Avatar from '../common/Avatar'
import { getDisplayName, getStatusLabel, isPremium } from '../../utils/userRoles'

export default function DashboardWelcome({ user }) {
  const premium = isPremium(user)

  return (
    <header className="dash-welcome">
      <Avatar user={user} size={56} />
      <div>
        <p className="dash-welcome__meta">
          {getStatusLabel(user.user_status_id)} · {premium ? 'Compte premium' : 'Compte gratuit'}
        </p>
        <h1>Bonjour {getDisplayName(user)}</h1>
        {!premium && (
          <p className="dash-welcome__premium">
            <Link to="/premium">Découvrir l’abonnement premium</Link>
          </p>
        )}
      </div>
    </header>
  )
}
