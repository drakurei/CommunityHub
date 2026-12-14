import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'
import { selectIsAdmin } from '../features/auth/authSlice'

// À placer à l'intérieur de ProtectedRoute : l'utilisateur est déjà connecté ici.
// L'API vérifie elle aussi le rôle, cette garde évite seulement d'afficher
// une interface inutilisable.
export default function AdminRoute() {
  const isAdmin = useSelector(selectIsAdmin)

  if (!isAdmin) {
    return <Navigate to="/dashboard" replace />
  }

  return <Outlet />
}
