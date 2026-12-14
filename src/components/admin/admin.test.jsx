import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CategoriesPanel from './CategoriesPanel'
import MembersPanel from './MembersPanel'
import { getCategories, createCategory } from '../../services/categoryService'
import { getUsers, updateUserStatus } from '../../services/userService'
import { memberState, renderWithProviders } from '../../test/renderWithProviders'

vi.mock('../../services/categoryService', () => ({ getCategories: vi.fn(), createCategory: vi.fn() }))
vi.mock('../../services/userService', () => ({ getUsers: vi.fn(), updateUserStatus: vi.fn() }))

const admin = memberState({ id: 1, pseudo: 'admin', user_status_id: 3 })

beforeEach(() => vi.clearAllMocks())

describe('CategoriesPanel', () => {
  it('refuse une catégorie déjà présente, sans tenir compte de la casse', async () => {
    getCategories.mockResolvedValue([{ id: 1, name: 'Sport' }])
    renderWithProviders(<CategoriesPanel />, { preloadedState: admin })

    await screen.findByText('Sport')
    await userEvent.type(screen.getByLabelText(/Nouvelle catégorie/), 'sPoRt')
    await userEvent.click(screen.getByRole('button', { name: 'Ajouter la catégorie' }))

    expect(await screen.findByText('Cette catégorie existe déjà.')).toBeInTheDocument()
    expect(createCategory).not.toHaveBeenCalled()
  })

  it('recharge la liste après une création réussie', async () => {
    getCategories.mockResolvedValueOnce([]).mockResolvedValueOnce([{ id: 2, name: 'Musique' }])
    createCategory.mockResolvedValue({ category: null, message: 'ok' })
    renderWithProviders(<CategoriesPanel />, { preloadedState: admin })

    await userEvent.type(await screen.findByLabelText(/Nouvelle catégorie/), 'Musique')
    await userEvent.click(screen.getByRole('button', { name: 'Ajouter la catégorie' }))

    expect(await screen.findByText('Musique')).toBeInTheDocument()
    expect(createCategory).toHaveBeenCalledWith('Musique')
  })
})

describe('MembersPanel', () => {
  const users = [
    { id: 1, pseudo: 'admin', email: 'a@a.fr', user_status_id: 3 },
    { id: 2, pseudo: 'lea', email: 'lea@a.fr', user_status_id: 1, is_premium: 1 },
    { id: 3, pseudo: 'tom', email: 'tom@a.fr', user_status_id: 1, is_premium: 0 },
  ]

  it('désactive la modification de son propre statut', async () => {
    getUsers.mockResolvedValue(users)
    renderWithProviders(<MembersPanel />, { preloadedState: admin })

    expect(await screen.findByLabelText('Nouveau statut de admin')).toBeDisabled()
    expect(screen.getByLabelText('Nouveau statut de lea')).toBeEnabled()
    expect(screen.getByText('Vous ne pouvez pas modifier votre propre statut.')).toBeInTheDocument()
  })

  it("change le statut après confirmation puis réponse de l'API", async () => {
    getUsers.mockResolvedValue(users)
    updateUserStatus.mockResolvedValue('ok')
    renderWithProviders(<MembersPanel />, { preloadedState: admin })

    await userEvent.selectOptions(await screen.findByLabelText('Nouveau statut de lea'), '2')
    const save = screen.getAllByRole('button', { name: 'Enregistrer' })[1]
    await userEvent.click(save)
    expect(updateUserStatus).not.toHaveBeenCalled()

    await userEvent.click(screen.getByRole('button', { name: 'Confirmer' }))
    expect(updateUserStatus).toHaveBeenCalledWith(2, 2)
  })

  it('réserve le statut organisateur aux membres premium', async () => {
    getUsers.mockResolvedValue(users)
    renderWithProviders(<MembersPanel />, { preloadedState: admin })

    const tomSelect = await screen.findByLabelText('Nouveau statut de tom')
    expect(within(tomSelect).getByRole('option', { name: /Organisateur/ })).toBeDisabled()
    const leaSelect = screen.getByLabelText('Nouveau statut de lea')
    expect(within(leaSelect).getByRole('option', { name: 'Organisateur' })).toBeEnabled()
  })
})
