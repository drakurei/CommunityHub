import { useSelector, useDispatch } from 'react-redux'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'
import LoginForm from '../components/auth/LoginForm'
import Notice from '../components/common/Notice'
import { selectIsAuthenticated } from '../features/auth/authSlice'
import { notify } from '../features/notifications/notificationsSlice'
import { getDisplayName } from '../utils/userRoles'
import '../styles/pages/auth.css'
import { publicAsset } from '../utils/assets'

const ASIDE_ITEMS = [
  'Retrouvez les événements auxquels vous êtes inscrit',
  'Répondez aux messages de vos contacts',
  'Gérez vos compétences et votre profil',
]

export default function LoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const sessionExpired = useSelector((state) => state.auth.sessionExpired)

  const redirectTo = location.state?.from?.pathname ?? '/dashboard'

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />
  }

  const handleSuccess = (user) => {
    dispatch(notify({ type: 'success', message: `Bonjour ${getDisplayName(user)}, vous êtes connecté.` }))
    navigate(redirectTo, { replace: true })
  }

  return (
    <AuthLayout
      title="Se connecter"
      intro="Utilisez votre pseudo ou l’adresse e-mail de votre compte."
      asideTitle="Content de vous revoir"
      asideItems={ASIDE_ITEMS}
      image={publicAsset('/images/atelier-peinture.webp')}
    >
      {sessionExpired && (
        <div className="mb-4">
          <Notice type="info">Votre session a expiré. Reconnectez-vous pour reprendre là où vous en étiez.</Notice>
        </div>
      )}
      {location.state?.from && !sessionExpired && (
        <div className="mb-4">
          <Notice type="info">Cette page est réservée aux membres connectés.</Notice>
        </div>
      )}
      <LoginForm onSuccess={handleSuccess} />
      <p className="auth-panel__switch">
        Pas encore membre ? <Link to="/register">Créer un compte</Link>
      </p>
    </AuthLayout>
  )
}
