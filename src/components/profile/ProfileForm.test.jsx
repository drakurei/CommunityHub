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

  it('n’affiche pas de succès quand l’API refuse et montre l’erreur du champ', async () => {
    mockFetch({ success: false, message: 'Données invalides', errors: { email: 'Adresse déjà utilisée' } })
    const { store } = renderWithProviders(<ProfileForm user={user} />, { preloadedState: memberState(user) })

    await userEvent.click(screen.getByRole('button', { name: 'Enregistrer les modifications' }))

    expect(await screen.findByText('Données invalides')).toBeInTheDocument()
    expect(screen.getAllByText('Adresse déjà utilisée').length).toBeGreaterThan(0)
    expect(store.getState().notifications).toHaveLength(0)
  })
})
