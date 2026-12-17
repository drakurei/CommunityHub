import { expect, it } from 'vitest'
import { listErrorDetails } from './apiErrors'

it('précise le champ concerné par chaque erreur de l’API', () => {
  const errors = { city: 'Ce champ est obligatoire', postal_code: 'Ce champ est obligatoire', autre: ['Trop court', 'Invalide'] }

  expect(listErrorDetails(errors)).toEqual([
    'Ville : Ce champ est obligatoire',
    'Code postal : Ce champ est obligatoire',
    'autre : Trop court Invalide',
  ])
})

it('accepte une liste de messages ou l’absence d’erreur', () => {
  expect(listErrorDetails(['Données invalides'])).toEqual(['Données invalides'])
  expect(listErrorDetails([])).toEqual([])
  expect(listErrorDetails(null)).toEqual([])
})
