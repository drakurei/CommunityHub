import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { Route, Routes } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import AdminRoute from './AdminRoute'
import PremiumRoute from './PremiumRoute'
import { guestState, memberState, renderWithProviders } from '../test/renderWithProviders'

function renderRoutes(route, preloadedState) {
  return renderWithProviders(
    <Routes>
      <Route path="/login" element={<p>Page de connexion</p>} />
      <Route path="/premium" element={<p>Offre premium</p>} />
      <Route path="/dashboard" element={<p>Tableau de bord</p>} />
      <Route element={<ProtectedRoute />}>
        <Route path="/profile" element={<p>Mon profil</p>} />
        <Route element={<PremiumRoute />}>
          <Route path="/my-skills/new" element={<p>Nouvelle compétence</p>} />
        </Route>
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<p>Administration</p>} />
        </Route>
      </Route>
    </Routes>,
    { route, preloadedState },
  )
}

describe('gardes de routes', () => {
  it('redirige un visiteur vers la connexion', () => {
    renderRoutes('/profile', guestState)
    expect(screen.getByText('Page de connexion')).toBeInTheDocument()
  })

  it('laisse passer un membre connecté', () => {
    renderRoutes('/profile', memberState())
    expect(screen.getByText('Mon profil')).toBeInTheDocument()
  })

  it("renvoie un membre standard vers l'offre premium", () => {
    renderRoutes('/my-skills/new', memberState({ is_premium: 0 }))
    expect(screen.getByText('Offre premium')).toBeInTheDocument()
  })

  it('autorise un membre premium', () => {
    renderRoutes('/my-skills/new', memberState({ is_premium: 1 }))
    expect(screen.getByText('Nouvelle compétence')).toBeInTheDocument()
  })

  it("refuse l'administration à un non-administrateur", () => {
    renderRoutes('/admin', memberState())
    expect(screen.getByText('Tableau de bord')).toBeInTheDocument()
  })
})
