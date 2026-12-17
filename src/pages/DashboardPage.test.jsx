import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import DashboardPage from './DashboardPage'
import { memberState, renderWithProviders } from '../test/renderWithProviders'

const ok = (data) => ({ ok: true, status: 200, json: () => Promise.resolve({ success: true, data }) })

describe('DashboardPage', () => {
  beforeEach(() => {
    globalThis.fetch = vi.fn((url) => {
      if (url.includes('/messages/')) {
        return Promise.resolve({ ok: false, status: 500, json: () => Promise.resolve({ success: false, message: 'Messages indisponibles' }) })
      }
      if (url.includes('/events/'))
        return Promise.resolve(
          ok({
            events: [
              { id: 5, name: 'Atelier poterie', start_date: '2099-01-10 18:00:00', end_date: '2099-01-11 18:00:00', creator_id: 9 },
              { id: 6, name: 'Balade passée', start_date: '2020-01-10 18:00:00', end_date: '2020-01-11 18:00:00', creator_id: 9 },
            ],
          }),
        )
      if (url.includes('/skills/')) return Promise.resolve(ok({ skills: [{ id: 1 }, { id: 2 }] }))
      return Promise.resolve(
        ok({
          contacts: [
            { id: 1, status: 'pending', sender_id: 7, receiver_id: 1 },
            { id: 2, status: 'pending', sender_id: 1, receiver_id: 8 },
            { id: 3, status: 'accepted', sender_id: 9, receiver_id: 1 },
          ],
        }),
      )
    })
  })

  it('un bloc en erreur n’empêche pas l’affichage des autres', async () => {
    renderWithProviders(<DashboardPage />, { preloadedState: memberState({ user_status_id: 2, is_premium: true }) })

    expect(await screen.findByText('Messages indisponibles')).toBeInTheDocument()
    expect((await screen.findAllByText('Atelier poterie')).length).toBeGreaterThan(0)
    expect(await screen.findByText('compétences proposées')).toBeInTheDocument()
    // La demande envoyée par l'utilisateur et le contact accepté ne comptent pas.
    expect(screen.getByText('demande de contact reçue')).toHaveTextContent('1 demande de contact reçue')
  })

  it('sépare les événements en cours et passés, avec un vote pour l’organisateur', async () => {
    renderWithProviders(<DashboardPage />, { preloadedState: memberState({ id: 1, is_premium: true }) })

    expect((await screen.findAllByText('Atelier poterie')).length).toBe(2)
    expect(screen.getAllByText('Balade passée')).toHaveLength(2)
    // Le vote n'apparaît que sur les inscriptions passées.
    expect(screen.getAllByRole('button', { name: /J’aime l’organisateur/ })).toHaveLength(1)
  })

  it('invite un membre non premium à passer premium', async () => {
    renderWithProviders(<DashboardPage />, { preloadedState: memberState({ id: 1, is_premium: false }) })

    expect(screen.getByText('Réservé aux membres premium')).toBeInTheDocument()
    expect(await screen.findByText('compétences proposées')).toBeInTheDocument()
  })
})
