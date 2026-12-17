import { expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MessagesPage from './MessagesPage'
import { memberState, renderWithProviders } from '../test/renderWithProviders'

const ok = (data) => ({ ok: true, status: 200, json: async () => ({ success: true, ...data }) })

it('garde le message en cours quand on actualise', async () => {
  globalThis.fetch = vi.fn(async (url) => {
    if (url.includes('/contacts/')) return ok({ contacts: [{ id: 1, status: 'accepted', sender_id: 1, receiver_id: 2 }] })
    if (url.includes('/users/')) return ok({ users: [{ id: 2, pseudo: 'lea' }] })
    return ok({ messages: [] })
  })
  renderWithProviders(<MessagesPage />, { preloadedState: memberState({ id: 1 }) })

  await userEvent.type(await screen.findByRole('textbox', { name: /Message/ }), 'Bonjour Léa')
  const callsBefore = fetch.mock.calls.length
  await userEvent.click(screen.getByRole('button', { name: 'Actualiser' }))

  await waitFor(() => expect(fetch.mock.calls.length).toBe(callsBefore + 3))
  expect(await screen.findByRole('textbox', { name: /Message/ })).toHaveValue('Bonjour Léa')
})
