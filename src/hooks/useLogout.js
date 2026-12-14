import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logoutUser } from '../features/auth/authSlice'
import { notify } from '../features/notifications/notificationsSlice'

export default function useLogout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  return async function logout() {
    await dispatch(logoutUser())
    dispatch(notify({ type: 'info', message: 'Vous êtes déconnecté. À bientôt.' }))
    navigate('/')
  }
}
