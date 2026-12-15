import { Lock } from 'lucide-react'
import Button from './Button'

// Remplace une fonctionnalité réservée aux membres premium.
export default function PremiumRequired({ children }) {
  return (
    <div className="premium-required">
      <Lock size={20} strokeWidth={1.5} aria-hidden="true" />
      <h2 className="premium-required__title">Réservé aux membres premium</h2>
      <p>{children}</p>
      <Button to="/premium" variant="accent">
        Découvrir l’offre premium
      </Button>
    </div>
  )
}
