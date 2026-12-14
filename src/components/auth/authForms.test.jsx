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
  const fill = (label, value) => userEvent.type(screen.getByLabelText(label), value)
  const next = () => userEvent.click(screen.getByRole('button', { name: 'Continuer' }))

  async function fillAccountStep() {
    await fill(/^Pseudo/, 'mathieu')
    await fill(/Adresse e-mail/, 'test@test.fr')
    await fill(/^Mot de passe/, 'password123')
    await fill(/Confirmer le mot de passe/, 'password123')
  }

  it('reste sur la première étape tant que les champs ne sont pas valides', async () => {
    renderWithProviders(<RegisterForm onSuccess={vi.fn()} />, { preloadedState: guestState })

    await next()

    expect(await screen.findByText('Choisissez un pseudo.')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Votre compte/ })).toBeInTheDocument()
  })

  it('vérifie que les deux mots de passe correspondent', async () => {
    renderWithProviders(<RegisterForm onSuccess={vi.fn()} />, { preloadedState: guestState })

    await fill(/^Mot de passe/, 'password123')
    await fill(/Confirmer le mot de passe/, 'autrechose')
    await next()

    expect(await screen.findByText('Les deux mots de passe ne correspondent pas.')).toBeInTheDocument()
  })

  it('permet d’afficher puis de masquer chaque mot de passe', async () => {
    renderWithProviders(<RegisterForm onSuccess={vi.fn()} />, { preloadedState: guestState })
    const password = screen.getByLabelText(/^Mot de passe/)
    const confirmation = screen.getByLabelText(/Confirmer le mot de passe/)

    await userEvent.click(screen.getByRole('button', { name: 'Afficher le mot de passe' }))
    expect(password).toHaveAttribute('type', 'text')
    expect(confirmation).toHaveAttribute('type', 'password')

    await userEvent.click(screen.getByRole('button', { name: 'Afficher la confirmation' }))
    expect(confirmation).toHaveAttribute('type', 'text')

    await userEvent.click(screen.getByRole('button', { name: 'Masquer le mot de passe' }))
    expect(password).toHaveAttribute('type', 'password')
  })

  it('ne propose pas de s’inscrire comme organisateur', () => {
    renderWithProviders(<RegisterForm onSuccess={vi.fn()} />, { preloadedState: guestState })

    expect(screen.queryByLabelText(/Organisateur/)).not.toBeInTheDocument()
    expect(screen.getByText(/passez d’abord premium/)).toBeInTheDocument()
  })

  it("envoie les données des quatre étapes avec l'avatar choisi, sans la confirmation", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 201,
      json: () => Promise.resolve({ success: true, message: 'Compte créé' }),
    })
    const onSuccess = vi.fn()
    renderWithProviders(<RegisterForm onSuccess={onSuccess} />, { preloadedState: guestState })

    await fillAccountStep()
    await next()

    await screen.findByRole('heading', { name: /Votre identité/ })
    await fill(/Prénom/, 'Jean')
    await fill(/^Nom/, 'Dupont')
    await fill(/Date de naissance/, '1990-05-12')
    await next()

    await screen.findByRole('heading', { name: /Vos coordonnées/ })
    await fill(/^Adresse\*?$/, '10 rue de Paris')
    await fill(/Code postal/, '75000')
    await fill(/Ville/, 'Paris')
    await next()

    await screen.findByRole('heading', { name: /Votre avatar/ })
    const thirdAvatar = screen.getByRole('radio', { name: 'Avatar 3' })
    await userEvent.click(thirdAvatar)
    await userEvent.click(screen.getByRole('button', { name: 'Créer mon compte' }))

    expect(onSuccess).toHaveBeenCalledWith('Compte créé')
    const body = JSON.parse(fetch.mock.calls[0][1].body)
    expect(body).toMatchObject({
      pseudo: 'mathieu',
      email: 'test@test.fr',
      user_status_id: 1,
      postal_code: '75000',
      avatar: thirdAvatar.value,
    })
    expect(body.avatar).toMatch(/^https:\/\/api\.dicebear\.com\//)
    expect(body).not.toHaveProperty('passwordConfirmation')
  })

  it('conserve les valeurs saisies quand on revient en arrière', async () => {
    renderWithProviders(<RegisterForm onSuccess={vi.fn()} />, { preloadedState: guestState })

    await fillAccountStep()
    await next()
    await screen.findByRole('heading', { name: /Votre identité/ })
    await userEvent.click(screen.getByRole('button', { name: 'Retour' }))

    expect(await screen.findByLabelText(/^Pseudo/)).toHaveValue('mathieu')
  })
})
