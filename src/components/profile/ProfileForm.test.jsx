import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ProfileForm from './ProfileForm'
import { memberState, renderWithProviders } from '../../test/renderWithProviders'

const user = {
  id: 1,
  pseudo: 'mathieu',
  email: 'm@test.fr',
  firstname: 'Jean',
  lastname: 'Dupont',
  birthdate: '1990-05-12',
  address: '10 rue de Paris',
  postal_code: '75000',
  city: 'Paris',
  phone: '',
  user_status_id: 2,
}

function mockFetch(response) {
  globalThis.fetch = vi.fn().mockResolvedValue({ ok: response.success, status: response.success ? 200 : 422, json: () => Promise.resolve(response) })
}

describe('ProfileForm', () => {
  beforeEach(() => vi.restoreAllMocks())

  it('est pré-rempli et n’envoie jamais le statut', async () => {
    mockFetch({ success: true, message: 'ok', data: { user: { ...user, city: 'Lyon' } } })
    const { store } = renderWithProviders(<ProfileForm user={user} />, { preloadedState: memberState(user) })

    expect(screen.getByLabelText(/Pseudo/)).toHaveValue('mathieu')
    await userEvent.clear(screen.getByLabelText(/Ville/))
    await userEvent.type(screen.getByLabelText(/Ville/), 'Lyon')
    await userEvent.click(screen.getByRole('button', { name: 'Enregistrer les modifications' }))

    await waitFor(() => expect(store.getState().auth.user.city).toBe('Lyon'))
    const body = JSON.parse(fetch.mock.calls[0][1].body)
    expect(body).not.toHaveProperty('user_status_id')
    expect(store.getState().notifications[0]).toMatchObject({ type: 'success' })
  })

  it('recharge le profil quand l’API confirme sans le renvoyer', async () => {
    const reply = (body) => ({ ok: true, status: 200, json: () => Promise.resolve(body) })
    globalThis.fetch = vi.fn(async (url) =>
      url.includes('/users/update.php')
        ? reply({ success: true, message: 'Profil modifié' })
        : reply({ success: true, user: { ...user, city: 'Nantes' } }),
    )
    const { store } = renderWithProviders(<ProfileForm user={user} />, { preloadedState: memberState(user) })

    await userEvent.click(screen.getByRole('button', { name: 'Enregistrer les modifications' }))

    await waitFor(() => expect(store.getState().auth.user.city).toBe('Nantes'))
  })

  it('garde les valeurs enregistrées si le profil ne peut pas être rechargé', async () => {
    globalThis.fetch = vi.fn(async (url) => {
      if (url.includes('/users/me.php')) throw new TypeError('réseau coupé')
      return { ok: true, status: 200, json: () => Promise.resolve({ success: true }) }
    })
    const { store } = renderWithProviders(<ProfileForm user={user} />, { preloadedState: memberState(user) })

    await userEvent.clear(screen.getByLabelText(/Ville/))
    await userEvent.type(screen.getByLabelText(/Ville/), 'Lille')
    await userEvent.click(screen.getByRole('button', { name: 'Enregistrer les modifications' }))

    await waitFor(() => expect(store.getState().auth.user.city).toBe('Lille'))
    expect(store.getState().notifications[0]).toMatchObject({ type: 'success' })
  })

  it('n’affiche pas de succès quand l’API refuse et montre l’erreur du champ', async () => {
    mockFetch({ success: false, message: 'Données invalides', errors: { email: 'Adresse déjà utilisée' } })
    const { store } = renderWithProviders(<ProfileForm user={user} />, { preloadedState: memberState(user) })

    await userEvent.click(screen.getByRole('button', { name: 'Enregistrer les modifications' }))

    expect(await screen.findByText('Données invalides')).toBeInTheDocument()
    expect(screen.getAllByText('Adresse déjà utilisée').length).toBeGreaterThan(0)
    expect(store.getState().notifications).toHaveLength(0)
  })
})
