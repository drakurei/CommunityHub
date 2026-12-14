import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LoginForm from './LoginForm'
import RegisterForm from './RegisterForm'
import { guestState, renderWithProviders } from '../../test/renderWithProviders'

describe('LoginForm', () => {
  it('affiche les erreurs sans appeler l’API quand les champs sont vides', async () => {
    globalThis.fetch = vi.fn()
    renderWithProviders(<LoginForm onSuccess={vi.fn()} />, { preloadedState: guestState })

    await userEvent.click(screen.getByRole('button', { name: 'Se connecter' }))

    expect(await screen.findByText('Indiquez votre pseudo ou votre adresse e-mail.')).toBeInTheDocument()
    expect(screen.getByText('Indiquez votre mot de passe.')).toBeInTheDocument()
    expect(fetch).not.toHaveBeenCalled()
  })

  it("affiche le message d'erreur renvoyé par l'API", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 401,
      json: () => Promise.resolve({ success: false, message: 'Identifiants incorrects' }),
    })
    const onSuccess = vi.fn()
    renderWithProviders(<LoginForm onSuccess={onSuccess} />, { preloadedState: guestState })

    await userEvent.type(screen.getByLabelText(/Pseudo ou adresse e-mail/), 'mathieu')
    await userEvent.type(screen.getByLabelText(/Mot de passe/), 'mauvais')
    await userEvent.click(screen.getByRole('button', { name: 'Se connecter' }))

    expect(await screen.findByText('Identifiants incorrects')).toBeInTheDocument()
    expect(onSuccess).not.toHaveBeenCalled()
  })
})

describe('RegisterForm', () => {
  it('vérifie que les deux mots de passe correspondent', async () => {
    renderWithProviders(<RegisterForm onSuccess={vi.fn()} />, { preloadedState: guestState })

    await userEvent.type(screen.getByLabelText(/^Mot de passe/), 'password123')
    await userEvent.type(screen.getByLabelText(/Confirmer le mot de passe/), 'autrechose')
    await userEvent.click(screen.getByRole('button', { name: 'Créer mon compte' }))

    expect(await screen.findByText('Les deux mots de passe ne correspondent pas.')).toBeInTheDocument()
  })

  it("envoie les données attendues par l'API, sans la confirmation", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 201,
      json: () => Promise.resolve({ success: true, message: 'Compte créé' }),
    })
    const onSuccess = vi.fn()
    renderWithProviders(<RegisterForm onSuccess={onSuccess} />, { preloadedState: guestState })

    const fill = (label, value) => userEvent.type(screen.getByLabelText(label), value)
    await fill(/^Pseudo/, 'mathieu')
    await fill(/Adresse e-mail/, 'test@test.fr')
    await fill(/^Mot de passe/, 'password123')
    await fill(/Confirmer le mot de passe/, 'password123')
    await fill(/Prénom/, 'Jean')
    await fill(/^Nom/, 'Dupont')
    await fill(/Date de naissance/, '1990-05-12')
    await fill(/^Adresse\*?$/, '10 rue de Paris')
    await fill(/Code postal/, '75000')
    await fill(/Ville/, 'Paris')
    await userEvent.click(screen.getByLabelText(/Organisateur/))
    await userEvent.click(screen.getByRole('button', { name: 'Créer mon compte' }))

    expect(onSuccess).toHaveBeenCalledWith('Compte créé')
    const body = JSON.parse(fetch.mock.calls[0][1].body)
    expect(body).toMatchObject({ pseudo: 'mathieu', email: 'test@test.fr', user_status_id: 2, postal_code: '75000' })
    expect(body).not.toHaveProperty('passwordConfirmation')
  })
})
