import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactForm from './ContactForm'
import { guestState, renderWithProviders } from '../../test/renderWithProviders'

describe('ContactForm', () => {
  it("annonce dès le départ que l'envoi n'est pas relié au serveur", () => {
    renderWithProviders(<ContactForm />, { preloadedState: guestState })
    expect(screen.getByText(/n’est pas encore relié au serveur/)).toBeInTheDocument()
  })

  it('ne mentionne aucun succès après une soumission valide', async () => {
    renderWithProviders(<ContactForm />, { preloadedState: guestState })

    await userEvent.type(screen.getByLabelText(/^Nom/), 'Dupont')
    await userEvent.type(screen.getByLabelText(/Prénom/), 'Jean')
    await userEvent.type(screen.getByLabelText(/Sujet/), 'Question')
    await userEvent.type(screen.getByLabelText(/^Message/), 'Bonjour, ceci est un message.')
    await userEvent.click(screen.getByRole('button', { name: 'Valider le message' }))

    expect(await screen.findByText(/pas pu être envoyé en ligne/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Copier le message' })).toBeInTheDocument()
    expect(screen.queryByText(/envoyé !|message envoyé|merci/i)).not.toBeInTheDocument()
  })

  it('affiche les erreurs quand le formulaire est vide', async () => {
    renderWithProviders(<ContactForm />, { preloadedState: guestState })
    await userEvent.click(screen.getByRole('button', { name: 'Valider le message' }))
    expect(await screen.findByText('Indiquez votre nom.')).toBeInTheDocument()
  })
})
