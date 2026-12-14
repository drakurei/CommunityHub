import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MySkillsPage from './MySkillsPage'
import SkillsPage from './SkillsPage'
import SkillForm from '../components/skills/SkillForm'
import { guestState, memberState, renderWithProviders } from '../test/renderWithProviders'
import { createSkill, getSkills } from '../services/skillService'

vi.mock('../services/skillService')

const SKILLS = [
  { id: 1, title: 'Cuisine', description: 'Repas pour vingt personnes', daily_price: 150 },
  { id: 2, title: 'Photo', description: 'Reportage et portraits', daily_price: 90 },
]

beforeEach(() => {
  vi.resetAllMocks()
  getSkills.mockResolvedValue(SKILLS)
})

describe('SkillForm', () => {
  it('bloque l’envoi quand les champs sont invalides', async () => {
    renderWithProviders(<SkillForm onCreated={vi.fn()} />, { preloadedState: memberState() })

    await userEvent.type(screen.getByLabelText(/Description/), 'trop court')
    await userEvent.type(screen.getByLabelText(/Tarif journalier/), '0')
    await userEvent.click(screen.getByRole('button', { name: 'Publier la compétence' }))

    expect(await screen.findByText('Indiquez le titre de la compétence.')).toBeInTheDocument()
    expect(screen.getByText('La description doit contenir au moins 20 caractères.')).toBeInTheDocument()
    expect(screen.getByText('Le tarif doit être supérieur à 0.')).toBeInTheDocument()
    expect(createSkill).not.toHaveBeenCalled()
  })

  it('envoie la compétence avec un tarif numérique', async () => {
    createSkill.mockResolvedValue({ message: 'ok' })
    const onCreated = vi.fn()
    renderWithProviders(<SkillForm onCreated={onCreated} />, { preloadedState: memberState() })

    await userEvent.type(screen.getByLabelText(/Titre/), 'Menuiserie')
    await userEvent.type(screen.getByLabelText(/Description/), 'Meubles sur mesure en bois massif')
    await userEvent.type(screen.getByLabelText(/Tarif journalier/), '120')
    await userEvent.click(screen.getByRole('button', { name: 'Publier la compétence' }))

    await vi.waitFor(() => expect(onCreated).toHaveBeenCalled())
    expect(createSkill).toHaveBeenCalledWith({
      title: 'Menuiserie',
      description: 'Meubles sur mesure en bois massif',
      daily_price: 120,
    })
  })
})

describe('MySkillsPage', () => {
  it('remplace le formulaire par un lien vers /premium pour un non-premium', async () => {
    renderWithProviders(<MySkillsPage />, { preloadedState: memberState({ is_premium: 0 }) })

    expect(await screen.findByText('Cuisine')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Publier la compétence' })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: /offre premium/i })).toHaveAttribute('href', '/premium')
    expect(getSkills).toHaveBeenCalledWith(1)
  })

  it('affiche le formulaire pour un membre premium', async () => {
    renderWithProviders(<MySkillsPage />, { preloadedState: memberState({ is_premium: 1 }) })

    expect(await screen.findByRole('button', { name: 'Publier la compétence' })).toBeInTheDocument()
  })
})

describe('SkillsPage', () => {
  it('filtre par recherche et trie par prix', async () => {
    renderWithProviders(<SkillsPage />, { preloadedState: guestState })

    await screen.findByText('Cuisine')
    await userEvent.selectOptions(screen.getByLabelText('Trier par'), 'price-asc')
    const titles = screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)
    expect(titles).toEqual(['Photo', 'Cuisine'])

    await userEvent.type(screen.getByLabelText('Rechercher'), 'portraits')
    expect(screen.queryByText('Cuisine')).not.toBeInTheDocument()
    expect(screen.getByText('Photo')).toBeInTheDocument()
  })

  it('affiche l’erreur de l’API', async () => {
    getSkills.mockRejectedValue(new Error('Serveur indisponible'))
    renderWithProviders(<SkillsPage />, { preloadedState: guestState })

    expect(await screen.findByText('Serveur indisponible')).toBeInTheDocument()
  })
})
