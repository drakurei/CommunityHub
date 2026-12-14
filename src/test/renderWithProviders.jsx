import { configureStore } from '@reduxjs/toolkit'
import { render } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import authReducer from '../features/auth/authSlice'
import notificationsReducer from '../features/notifications/notificationsSlice'

// Rend un composant avec un store neuf et un routeur en mémoire.
export function renderWithProviders(ui, { preloadedState, route = '/' } = {}) {
  const store = configureStore({
    reducer: { auth: authReducer, notifications: notificationsReducer },
    preloadedState,
  })

  const result = render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </Provider>,
  )

  return { store, ...result }
}

export const guestState = {
  auth: { user: null, token: null, sessionChecked: true, sessionExpired: false },
}

export function memberState(user = {}) {
  return {
    auth: {
      user: { id: 1, pseudo: 'mathieu', user_status_id: 1, ...user },
      token: 'token-de-test',
      sessionChecked: true,
      sessionExpired: false,
    },
  }
}
