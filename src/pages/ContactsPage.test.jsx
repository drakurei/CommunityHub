import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactsPage from './ContactsPage'
import { guestState, memberState, renderWithProviders } from '../test/renderWithProviders'
import { getUsers } from '../services/userService'
import { acceptContact, getContacts } from '../services/contactService'

vi.mock('../services/userService', () => ({ getUsers: vi.fn() }))
vi.mock('../services/contactService', () => ({ getContacts: vi.fn(), acceptContact: vi.fn() }))

const users = [
  { id: 1, pseudo: 'mathieu', user_status_id: 1 },
  { id: 7, pseudo: 'lea', firstname: 'Léa', lastname: 'Martin', user_status_id: 1, city: 'Lyon' },
]
const pendingRequest = { id: 30, accepted: false, direction: 'received', otherId: 7, otherPseudo: null }

describe('ContactsPage', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    getUsers.mockResolvedValue(users)
  })

  it('invite un visiteur à se connecter quand l’API refuse la liste', async () => {
    getUsers.mockRejectedValue({ message: 'Connexion requise', status: 401 })
    renderWithProviders(<ContactsPage />, { preloadedState: guestState })

    expect(await screen.findByText('Connectez-vous pour voir cette page')).toBeInTheDocument()
  })

  it('trouve un membre sans tenir compte des accents', async () => {
    getContacts.mockResolvedValue([])
    renderWithProviders(<ContactsPage />, { preloadedState: memberState() })

    await userEvent.type(await screen.findByLabelText('Rechercher un membre'), 'LEA MARTIN')

    expect(screen.getByText('Léa Martin')).toBeInTheDocument()
    expect(screen.getByText('1 membre')).toBeInTheDocument()
  })

  it('n’annonce l’acceptation qu’après la réponse de l’API', async () => {
    getContacts.mockResolvedValueOnce([pendingRequest]).mockResolvedValueOnce([{ ...pendingRequest, accepted: true }])
    let answer
    acceptContact.mockReturnValue(new Promise((resolve) => (answer = resolve)))
    const { store } = renderWithProviders(<ContactsPage />, { preloadedState: memberState() })

    await userEvent.click(await screen.findByRole('tab', { name: /Demandes reçues/ }))
    await userEvent.click(await screen.findByRole('button', { name: 'Accepter' }))

    expect(acceptContact).toHaveBeenCalledWith(30)
    expect(store.getState().notifications).toHaveLength(0)

    answer('Demande acceptée')
    await waitFor(() => expect(store.getState().notifications).toHaveLength(1))
    expect(store.getState().notifications[0]).toMatchObject({ type: 'success', message: 'Demande acceptée' })
  })

  it('affiche l’erreur de l’API et garde la demande en attente si l’acceptation échoue', async () => {
    getContacts.mockResolvedValue([pendingRequest])
    acceptContact.mockRejectedValue({ message: 'Demande introuvable', status: 404 })
    const { store } = renderWithProviders(<ContactsPage />, { preloadedState: memberState() })

    await userEvent.click(await screen.findByRole('tab', { name: /Demandes reçues/ }))
    await userEvent.click(await screen.findByRole('button', { name: 'Accepter' }))

    expect(await screen.findByText('Demande introuvable')).toBeInTheDocument()
    expect(store.getState().notifications).toHaveLength(0)
    expect(screen.getByRole('button', { name: 'Accepter' })).toBeInTheDocument()
  })
})
