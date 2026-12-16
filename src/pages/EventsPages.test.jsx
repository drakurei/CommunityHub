import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Route, Routes } from 'react-router-dom'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import EventsPage from './EventsPage'
import EventDetailsPage from './EventDetailsPage'
import EventEditPage from './EventEditPage'
import EventCreatePage from './EventCreatePage'
import { getEvents, getEvent } from '../services/eventService'
import { guestState, memberState, renderWithProviders } from '../test/renderWithProviders'

vi.mock('../services/eventService', async (importOriginal) => ({
  ...(await importOriginal()),
  getEvents: vi.fn(),
  getEvent: vi.fn(),
}))
vi.mock('../services/categoryService', () => ({
  getCategories: vi.fn().mockResolvedValue([{ id: 3, name: 'Musique' }]),
}))

const event = { id: 5, name: 'Atelier cuisine', creator_id: 7, start_date: '2099-03-10 18:00:00', end_date: '2099-03-10 20:00:00', price_type: 'gratuit', event_type: 'presentiel', max_participants: 10 }

beforeEach(() => {
  getEvents.mockReset().mockResolvedValue([])
  getEvent.mockReset().mockResolvedValue({ event, messages: [] })
})

describe('EventsPage', () => {
  it('lit les filtres dans l’URL et les envoie à getEvents', async () => {
    renderWithProviders(<EventsPage />, { preloadedState: guestState, route: '/events?q=yoga&type=distanciel&category_id=3' })

    await screen.findByText('Aucun événement trouvé')
    expect(getEvents).toHaveBeenCalledWith({ q: 'yoga', category_id: '3', type: 'distanciel', price_type: '', date_filter: '' })
  })

  it('relance la recherche quand un filtre change', async () => {
    renderWithProviders(<EventsPage />, { preloadedState: guestState })
    await screen.findByText('Aucun événement trouvé')

    await userEvent.selectOptions(screen.getByLabelText('Tarif'), 'payant')

    await vi.waitFor(() => expect(getEvents).toHaveBeenLastCalledWith(expect.objectContaining({ price_type: 'payant' })))
  })

  it('montre le bouton de création seulement aux organisateurs validés', async () => {
    const { unmount } = renderWithProviders(<EventsPage />, { preloadedState: memberState({ is_premium: 1 }) })
    await screen.findByText('Aucun événement trouvé')
    expect(screen.queryByText('Créer un événement')).not.toBeInTheDocument()
    unmount()

    renderWithProviders(<EventsPage />, { preloadedState: memberState({ user_status_id: 2, is_premium: 1 }) })
    expect(await screen.findByText('Créer un événement')).toBeInTheDocument()
  })
})

describe('EventDetailsPage', () => {
  const renderDetails = (preloadedState) =>
    renderWithProviders(
      <Routes>
        <Route path="/events/:id" element={<EventDetailsPage />} />
      </Routes>,
      { preloadedState, route: '/events/5' },
    )

  it('affiche Modifier au créateur', async () => {
    renderDetails(memberState({ id: 7 }))
    expect(await screen.findByRole('link', { name: /Modifier/ })).toBeInTheDocument()
  })

  it('masque Modifier à un autre membre et à un visiteur', async () => {
    const { unmount } = renderDetails(memberState({ id: 8 }))
    await screen.findByRole('heading', { name: 'Atelier cuisine' })
    expect(screen.queryByRole('link', { name: /Modifier/ })).not.toBeInTheDocument()
    unmount()

    renderDetails(guestState)
    await screen.findByRole('heading', { name: 'Atelier cuisine' })
    expect(screen.queryByRole('link', { name: /Modifier/ })).not.toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /Connectez-vous/ })[0]).toHaveAttribute('href', '/login')
  })
})

describe('EventCreatePage', () => {
  const FORM = "Nom de l'événement"
  const PREMIUM = 'Réservé aux membres premium'
  const ORGANIZER = 'Réservé aux organisateurs validés'

  it.each([
    ['membre simple', { user_status_id: 1, is_premium: 0 }, PREMIUM],
    ['membre premium non validé', { user_status_id: 1, is_premium: 1 }, ORGANIZER],
    ['organisateur sans premium', { user_status_id: 2, is_premium: 0 }, PREMIUM],
    ['organisateur validé', { user_status_id: 2, is_premium: 1 }, FORM],
    ['administrateur premium', { user_status_id: 3, is_premium: 1 }, FORM],
  ])('%s', async (_name, user, expected) => {
    renderWithProviders(<EventCreatePage />, { preloadedState: memberState(user) })

    expect(await screen.findByText(expected, { exact: false })).toBeInTheDocument()
    const others = [FORM, PREMIUM, ORGANIZER].filter((text) => text !== expected)
    others.forEach((text) => expect(screen.queryByText(text, { exact: false })).not.toBeInTheDocument())
  })
})

describe('EventEditPage', () => {
  it('affiche un message si l’utilisateur n’a pas le droit de modifier', async () => {
    renderWithProviders(
      <Routes>
        <Route path="/events/:id/edit" element={<EventEditPage />} />
      </Routes>,
      { preloadedState: memberState({ id: 8 }), route: '/events/5/edit' },
    )
    expect(await screen.findByText(/Seul l'organisateur ou un administrateur/)).toBeInTheDocument()
  })
})
