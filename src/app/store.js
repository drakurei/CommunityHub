import { configureStore } from '@reduxjs/toolkit'
import authReducer, { sessionExpired } from '../features/auth/authSlice'
import notificationsReducer, { notify } from '../features/notifications/notificationsSlice'
import { setUnauthorizedHandler } from '../services/api'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    notifications: notificationsReducer,
  },
})

setUnauthorizedHandler(() => {
  if (!store.getState().auth.token) return
  store.dispatch(sessionExpired())
  store.dispatch(notify({ type: 'error', message: 'Votre session a expiré. Reconnectez-vous pour continuer.' }))
})
