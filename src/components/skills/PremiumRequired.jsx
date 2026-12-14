import { Lock } from 'lucide-react'
import Button from '../common/Button'

// Remplace le formulaire de création pour les membres non premium.
export default function PremiumRequired() {
  return (
    <div className="premium-required">
      <Lock size={20} strokeWidth={1.5} aria-hidden="true" />
      <h2 className="premium-required__title">Réservé aux membres premium</h2>
      <p>
        Seuls les membres premium peuvent publier des compétences. Passez à l’offre premium pour proposer les vôtres
        avec un tarif journalier.
      </p>
      <Button to="/premium" variant="accent">
        Découvrir l’offre premium
      </Button>
    </div>
  )
}
