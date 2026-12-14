import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MessageForm from './MessageForm'
import { memberState, renderWithProviders } from '../../test/renderWithProviders'

const recipients = [
  { otherId: 5, otherPseudo: 'lea', member: { id: 5, pseudo: 'lea', firstname: 'Léa', lastname: 'Martin' } },
]

describe('MessageForm', () => {
  it('ne propose que les contacts acceptés', () => {
    renderWithProviders(<MessageForm recipients={recipients} onSend={vi.fn()} />, { preloadedState: memberState() })

    const options = screen.getAllByRole('option').map((option) => option.textContent)
    expect(options).toEqual(['Choisir un contact', 'Léa Martin'])
  })

  it("explique pourquoi il n'y a pas de destinataire", () => {
    renderWithProviders(<MessageForm recipients={[]} onSend={vi.fn()} />, { preloadedState: memberState() })

    expect(screen.getByText(/Vous ne pouvez écrire qu'à vos contacts acceptés/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Envoyer' })).not.toBeInTheDocument()
  })

  it('valide le destinataire et le message avant envoi', async () => {
    const onSend = vi.fn()
    renderWithProviders(<MessageForm recipients={recipients} onSend={onSend} />, { preloadedState: memberState() })

    await userEvent.click(screen.getByRole('button', { name: 'Envoyer' }))

    expect(await screen.findByText('Choisissez un destinataire.')).toBeInTheDocument()
    expect(screen.getByText('Écrivez votre message.')).toBeInTheDocument()
    expect(onSend).not.toHaveBeenCalled()
  })

  it('envoie le message au contact choisi et affiche une erreur API', async () => {
    const onSend = vi.fn().mockRejectedValue({ message: 'Ce membre n’est pas votre contact.' })
    renderWithProviders(<MessageForm recipients={recipients} defaultReceiverId={5} onSend={onSend} />, {
      preloadedState: memberState(),
    })

    await userEvent.type(screen.getByLabelText(/Message/), 'Bonjour')
    await userEvent.click(screen.getByRole('button', { name: 'Envoyer' }))

    expect(onSend).toHaveBeenCalledWith(5, 'Bonjour')
    expect(await screen.findByText('Ce membre n’est pas votre contact.')).toBeInTheDocument()
  })
})
