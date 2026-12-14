import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import MemberActions from './MemberActions'
import { memberState, renderWithProviders } from '../../test/renderWithProviders'

const render = (member, relation = null) =>
  renderWithProviders(<MemberActions member={member} relation={relation} onContactRequested={() => {}} />, {
    preloadedState: memberState(),
  })

describe('MemberActions', () => {
  it("masque le bouton J'aime pour un simple membre", () => {
    render({ id: 4, pseudo: 'lea', user_status_id: 1 })

    expect(screen.queryByRole('button', { name: /J'aime/ })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Ajouter en contact' })).toBeInTheDocument()
  })

  it("affiche le bouton J'aime pour un organisateur", () => {
    render({ id: 4, pseudo: 'paul', user_status_id: 2 })

    expect(screen.getByRole('button', { name: /J'aime/ })).toBeInTheDocument()
  })

  it("n'affiche pas « Ajouter en contact » quand une demande existe déjà", () => {
    render({ id: 4, pseudo: 'lea', user_status_id: 1 }, 'sent')

    expect(screen.queryByRole('button', { name: 'Ajouter en contact' })).not.toBeInTheDocument()
    expect(screen.getByText('Votre demande est en attente de réponse.')).toBeInTheDocument()
  })
})
