import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import Header from './Header'
import { guestState, memberState, renderWithProviders } from '../../test/renderWithProviders'

describe('Header', () => {
  it('propose la connexion et l’inscription à un visiteur', () => {
    renderWithProviders(<Header />, { preloadedState: guestState })

    expect(screen.getByRole('link', { name: 'Se connecter' })).toHaveAttribute('href', '/login')
    expect(screen.getByRole('link', { name: 'Rejoindre' })).toHaveAttribute('href', '/register')
    expect(screen.queryByRole('link', { name: 'Messages' })).not.toBeInTheDocument()
  })

  it('affiche les messages et le menu du compte à un membre connecté', () => {
    renderWithProviders(<Header />, { preloadedState: memberState({ pseudo: 'mathieu' }) })

    expect(screen.getByRole('link', { name: 'Messages' })).toHaveAttribute('href', '/messages')
    expect(screen.getByRole('button', { name: 'Ouvrir le menu du compte' })).toHaveTextContent('mathieu')
    expect(screen.queryByRole('link', { name: 'Se connecter' })).not.toBeInTheDocument()
  })

  it('marque la page courante dans la navigation principale', () => {
    renderWithProviders(<Header />, { preloadedState: guestState, route: '/events' })

    const nav = screen.getByRole('navigation', { name: 'Navigation principale' })
    expect(nav.querySelector('[aria-current="page"]')).toHaveTextContent('Événements')
  })
})
