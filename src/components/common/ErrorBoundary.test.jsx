import { expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import ErrorBoundary from './ErrorBoundary'

function BrokenPage() {
  throw new Error('page non téléchargée')
}

it('remplace une page en erreur par un message, puis réessaie à la page suivante', () => {
  // React signale l'erreur dans la console : on la masque pendant ce test.
  const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
  const { rerender } = render(
    <ErrorBoundary resetKey="/skills">
      <BrokenPage />
    </ErrorBoundary>,
  )
  expect(screen.getByRole('alert')).toHaveTextContent('Cette page n’a pas pu s’afficher')
  expect(screen.getByRole('button', { name: 'Recharger la page' })).toBeInTheDocument()

  rerender(
    <ErrorBoundary resetKey="/events">
      <p>Événements</p>
    </ErrorBoundary>,
  )
  expect(screen.getByText('Événements')).toBeInTheDocument()
  consoleError.mockRestore()
})
