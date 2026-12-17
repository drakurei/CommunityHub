import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../../App'
import { renderWithProviders } from '../../test/renderWithProviders'

const TOKEN_KEY = 'communityhub_token'
const user = { id: 1, pseudo: 'lea', user_status_id: 1 }

// Session conservée dans le navigateur, pas encore vérifiée auprès de l'API.
const storedSession = { auth: { user: null, token: 'abc', sessionChecked: false, sessionExpired: false, sessionError: null } }

const reply = (status, body) => ({ ok: status === 200, status, json: async () => body })

describe('session conservée au chargement', () => {
  beforeEach(() => localStorage.setItem(TOKEN_KEY, 'abc'))

  it('garde la session pendant une panne, puis la retrouve avec Réessayer', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new TypeError('réseau coupé'))
    renderWithProviders(<App />, { preloadedState: storedSession, route: '/premium' })

    expect(await screen.findByText(/Impossible de joindre le serveur/)).toBeInTheDocument()
    expect(localStorage.getItem(TOKEN_KEY)).toBe('abc')

    globalThis.fetch = vi.fn(async (url) =>
      reply(200, url.includes('/users/me.php') ? { success: true, user } : { success: true, payments: [] }),
    )
    await userEvent.click(screen.getByRole('button', { name: 'Réessayer' }))

    expect(await screen.findByRole('heading', { name: 'Offre premium' }, { timeout: 5000 })).toBeInTheDocument()
    expect(fetch.mock.calls.filter(([url]) => url.includes('/users/me.php'))).toHaveLength(1)
  })

  it('ferme la session quand l’API refuse le token', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue(reply(401, { success: false, message: 'Token invalide', errors: [] }))
    const { store } = renderWithProviders(<App />, { preloadedState: storedSession, route: '/premium' })

    expect(await screen.findByRole('heading', { name: 'Se connecter' }, { timeout: 5000 })).toBeInTheDocument()
    expect(localStorage.getItem(TOKEN_KEY)).toBeNull()
    expect(store.getState().auth.token).toBeNull()
  })
})
