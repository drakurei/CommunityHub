import { useDispatch, useSelector } from 'react-redux'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { selectIsAuthenticated, selectSessionChecked, selectSessionError, sessionRetried } from '../features/auth/authSlice'
import Button from '../components/common/Button'
import Notice from '../components/common/Notice'
import PageLoader from '../components/common/PageLoader'

// Bloque l'accès aux pages privées tant que l'utilisateur n'est pas connecté.
// La page demandée est mémorisée pour y revenir après la connexion.
export default function ProtectedRoute() {
  const dispatch = useDispatch()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const sessionChecked = useSelector(selectSessionChecked)
  const sessionError = useSelector(selectSessionError)
  const location = useLocation()

  if (!sessionChecked) {
    return <PageLoader label="Vérification de votre session" />
  }

  // Le serveur n'a pas répondu : la session est gardée, on propose de réessayer.
  if (sessionError) {
    return (
      <div className="page">
        <div className="page-container page-error">
          <Notice type="error" error={sessionError} />
          <Button onClick={() => dispatch(sessionRetried())}>Réessayer</Button>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
