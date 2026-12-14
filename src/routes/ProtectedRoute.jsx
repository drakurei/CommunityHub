import { useSelector } from 'react-redux'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { selectIsAuthenticated, selectSessionChecked } from '../features/auth/authSlice'
import PageLoader from '../components/common/PageLoader'

// Bloque l'accès aux pages privées tant que l'utilisateur n'est pas connecté.
// La page demandée est mémorisée pour y revenir après la connexion.
export default function ProtectedRoute() {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const sessionChecked = useSelector(selectSessionChecked)
  const location = useLocation()

  if (!sessionChecked) {
    return <PageLoader label="Vérification de votre session" />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
