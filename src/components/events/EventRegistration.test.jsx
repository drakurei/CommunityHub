import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import EventRegistration from './EventRegistration'
import { registerToEvent } from '../../services/eventService'
import { guestState, renderWithProviders } from '../../test/renderWithProviders'

vi.mock('../../services/eventService', async (importOriginal) => ({
  ...(await importOriginal()),
  registerToEvent: vi.fn(),
}))

const paidEvent = { id: 4, price_type: 'payant', price: '30' }

function renderRegistration(props) {
  return renderWithProviders(
    <EventRegistration
      event={paidEvent}
      isAuthenticated
      isPremium
      isRegistered={false}
      isFull={false}
      onRegistered={vi.fn()}
      {...props}
    />,
    { preloadedState: guestState },
  )
}

describe('EventRegistration', () => {
  it('réserve l’inscription aux membres premium', () => {
    renderRegistration({ isPremium: false })

    expect(screen.getByText(/réservée aux membres premium/)).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('affiche un message au lieu du bouton quand l’événement est complet', () => {
    renderRegistration({ isFull: true })

    expect(screen.getByText(/nombre maximum de participants est atteint/)).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('indique la commission de 10 % et paie par Stripe', async () => {
    registerToEvent.mockResolvedValue({ message: 'Inscription validée' })
    const onRegistered = vi.fn()
    renderRegistration({ onRegistered })

    expect(screen.getByText(/commission de 10 %/)).toHaveTextContent('3,00')
    await userEvent.click(screen.getByRole('button', { name: /Payer 30,00\s€ et s’inscrire/ }))

    expect(registerToEvent).toHaveBeenCalledWith(4, 'stripe')
    expect(onRegistered).toHaveBeenCalled()
  })
})
