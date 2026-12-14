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
      if (url.includes('/events/')) return Promise.resolve(ok({ events: [{ id: 5, name: 'Atelier poterie', start_date: '2027-01-10 18:00:00' }] }))
      if (url.includes('/skills/')) return Promise.resolve(ok({ skills: [{ id: 1 }, { id: 2 }] }))
      return Promise.resolve(ok({ contacts: [{ id: 1, status: 'pending' }, { id: 2, status: 'accepted' }] }))
    })
  })

  it('un bloc en erreur n’empêche pas l’affichage des autres', async () => {
    renderWithProviders(<DashboardPage />, { preloadedState: memberState({ user_status_id: 2 }) })

    expect(await screen.findByText('Messages indisponibles')).toBeInTheDocument()
    expect((await screen.findAllByText('Atelier poterie')).length).toBeGreaterThan(0)
    expect(await screen.findByText('compétences proposées')).toBeInTheDocument()
    expect(screen.getByText('demande de contact en attente')).toBeInTheDocument()
  })
})
