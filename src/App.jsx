import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { MotionConfig } from 'motion/react'
import Router from './routes/Router'
import { fetchCurrentUser } from './features/auth/authSlice'

export default function App() {
  const dispatch = useDispatch()
  const token = useSelector((state) => state.auth.token)
  const sessionChecked = useSelector((state) => state.auth.sessionChecked)

  // Au chargement, un token conservé est vérifié en rechargeant le profil.
  useEffect(() => {
    if (token && !sessionChecked) {
      dispatch(fetchCurrentUser())
    }
  }, [dispatch, token, sessionChecked])

  return (
    // Les animations respectent le réglage « réduire les animations » du système.
    <MotionConfig reducedMotion="user">
      <Router />
    </MotionConfig>
  )
}
