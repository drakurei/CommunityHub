import { useSelector } from 'react-redux'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { selectIsPremium } from '../features/auth/authSlice'

// À placer à l'intérieur de ProtectedRoute. Un membre standard est redirigé
// vers l'offre premium, avec la page visée pour l'y renvoyer ensuite.
export default function PremiumRoute() {
  const isPremium = useSelector(selectIsPremium)
  const location = useLocation()

  if (!isPremium) {
    return <Navigate to="/premium" replace state={{ from: location }} />
  }

  return <Outlet />
}
