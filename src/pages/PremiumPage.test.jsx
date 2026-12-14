import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import PremiumPage from './PremiumPage'
import { memberState, renderWithProviders } from '../test/renderWithProviders'
import { api } from '../services/api'
import { getMe } from '../services/userService'

vi.mock('../services/api', () => ({ api: { get: vi.fn(), post: vi.fn() } }))
vi.mock('../services/userService')

beforeEach(() => {
  vi.resetAllMocks()
  api.get.mockResolvedValue({ data: [] })
})

describe('PremiumPage', () => {
  it('envoie 19.99 et recharge le profil après la réponse de l’API', async () => {
    api.post.mockResolvedValue({ message: 'Paiement validé' })
    getMe.mockResolvedValue({ is_premium: 1 })
    renderWithProviders(<PremiumPage />, { preloadedState: memberState({ is_premium: 0 }) })

    await userEvent.click(await screen.findByRole('button', { name: /Payer/ }))

    expect(api.post).toHaveBeenCalledWith('/payments/premium.php', { payment_method: 'stripe', amount: 19.99 })
    expect(await screen.findByText('Vous êtes membre premium.')).toBeInTheDocument()
  })

  it('n’affiche pas de succès quand l’API refuse le paiement', async () => {
    api.post.mockRejectedValue(Object.assign(new Error('Paiement refusé'), { status: 400 }))
    renderWithProviders(<PremiumPage />, { preloadedState: memberState({ is_premium: 0 }) })

    await userEvent.click(await screen.findByRole('button', { name: /Payer/ }))

    expect(await screen.findByText('Paiement refusé')).toBeInTheDocument()
    expect(screen.queryByText('Vous êtes membre premium.')).not.toBeInTheDocument()
    expect(getMe).not.toHaveBeenCalled()
  })

  it('envoie le mode chèque et ne demande jamais de numéro de carte', async () => {
    api.post.mockResolvedValue({ message: 'Chèque enregistré' })
    getMe.mockResolvedValue({ is_premium: 0 })
    renderWithProviders(<PremiumPage />, { preloadedState: memberState({ is_premium: 0 }) })

    expect(screen.queryByLabelText(/numéro de carte/i)).not.toBeInTheDocument()
    await userEvent.click(await screen.findByLabelText(/Chèque/))
    await userEvent.click(screen.getByRole('button', { name: /Déclarer mon chèque/ }))

    await vi.waitFor(() => expect(api.post).toHaveBeenCalled())
    expect(api.post).toHaveBeenCalledWith('/payments/premium.php', { payment_method: 'cheque', amount: 19.99 })
  })
})
