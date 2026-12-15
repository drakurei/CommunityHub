import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import EventForm from './EventForm'

const categories = [
  { id: 1, name: 'Sport' },
  { id: 2, name: 'Musique' },
]

function fillValidForm() {
  fireEvent.change(screen.getByLabelText(/Nom de l'événement/), { target: { value: ' Yoga au parc ' } })
  fireEvent.change(screen.getByLabelText(/Catégorie/), { target: { value: '2' } })
  fireEvent.change(screen.getByLabelText(/Début/), { target: { value: '2027-03-10T18:00' } })
  fireEvent.change(screen.getByLabelText(/Fin/), { target: { value: '2027-03-11T20:00' } })
  fireEvent.change(screen.getByLabelText(/Présentation/), {
    target: { value: 'Une heure de yoga doux en plein air.' },
  })
}

function renderForm(onSubmit = vi.fn().mockResolvedValue()) {
  render(<EventForm categories={categories} submitLabel="Créer" onSubmit={onSubmit} />)
  return onSubmit
}

describe('EventForm', () => {
  it('affiche les erreurs sans envoyer un formulaire vide', async () => {
    const onSubmit = renderForm()
    await userEvent.click(screen.getByRole('button', { name: 'Créer' }))

    expect(await screen.findByText("Indiquez le nom de l'événement.")).toBeInTheDocument()
    expect(screen.getByText('Choisissez une catégorie.')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('refuse une date de fin le même jour que le début', async () => {
    const onSubmit = renderForm()
    fillValidForm()
    fireEvent.change(screen.getByLabelText(/Fin/), { target: { value: '2027-03-10T23:00' } })
    await userEvent.click(screen.getByRole('button', { name: 'Créer' }))

    expect(await screen.findByText('La fin doit être au moins le lendemain du début.')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('exige une présentation', async () => {
    const onSubmit = renderForm()
    fillValidForm()
    fireEvent.change(screen.getByLabelText(/Présentation/), { target: { value: 'Court' } })
    await userEvent.click(screen.getByRole('button', { name: 'Créer' }))

    expect(await screen.findByText(/20 caractères au moins/)).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('exige un prix supérieur à 0 pour un événement payant', async () => {
    const onSubmit = renderForm()
    fillValidForm()
    await userEvent.click(screen.getByLabelText('Payant'))
    await userEvent.click(screen.getByRole('button', { name: 'Créer' }))

    expect(await screen.findByText(/prix supérieur à 0/)).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('refuse un nombre de places qui n’est pas un entier', async () => {
    const onSubmit = renderForm()
    fillValidForm()
    fireEvent.change(screen.getByLabelText(/Nombre de places/), { target: { value: '2.5' } })
    await userEvent.click(screen.getByRole('button', { name: 'Créer' }))

    expect(await screen.findByText('Indiquez un nombre entier, au moins 1.')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('envoie le corps attendu par l’API, avec un prix à 0 pour un événement gratuit', async () => {
    const onSubmit = renderForm()
    fillValidForm()
    await userEvent.click(screen.getByRole('button', { name: 'Créer' }))

    await vi.waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1))
    expect(onSubmit).toHaveBeenCalledWith({
      event_category_id: 2,
      name: 'Yoga au parc',
      event_type: 'presentiel',
      price_type: 'gratuit',
      price: 0,
      max_participants: 20,
      start_date: '2027-03-10 18:00:00',
      end_date: '2027-03-11 20:00:00',
      image: '',
      introduction: 'Une heure de yoga doux en plein air.',
    })
  })

  it('affiche l’erreur renvoyée par l’API', async () => {
    renderForm(vi.fn().mockRejectedValue({ message: 'Catégorie inconnue', errors: null }))
    fillValidForm()
    await userEvent.click(screen.getByRole('button', { name: 'Créer' }))

    expect(await screen.findByText('Catégorie inconnue')).toBeInTheDocument()
  })
})
