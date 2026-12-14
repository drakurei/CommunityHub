import { useSelector } from 'react-redux'
import { Receipt } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import PageLoader from '../components/common/PageLoader'
import EmptyState from '../components/common/EmptyState'
import Notice from '../components/common/Notice'
import PremiumCheckout from '../components/payments/PremiumCheckout'
import PaymentHistory from '../components/payments/PaymentHistory'
import useFetch from '../hooks/useFetch'
import { selectCurrentUser, selectIsPremium } from '../features/auth/authSlice'
import { USER_STATUS } from '../utils/userRoles'
import { PREMIUM_PRICE, getPayments } from '../services/paymentService'
import { formatPrice } from '../utils/formatters'
import '../styles/pages/premium.css'

// Page connectée : offre premium, paiement et historique.
export default function PremiumPage() {
  const isPremium = useSelector(selectIsPremium)
  const user = useSelector(selectCurrentUser)
  const isOrganizerAlready = Number(user?.user_status_id) >= USER_STATUS.ORGANIZER
  const { data: payments, error, loading, reload } = useFetch(getPayments)

  return (
    <>
      <PageHeader eyebrow="Mon espace" title="Offre premium" lead="Publiez vos compétences et fixez votre tarif journalier." />

      <div className="premium-layout">
        <section className="premium-offer" aria-labelledby="premium-offer-title">
          <p className="premium-offer__price tabular">{formatPrice(PREMIUM_PRICE)}</p>
          <h2 id="premium-offer-title" className="premium-offer__title">
            Ce que débloque le premium
          </h2>
          <ul className="premium-offer__list">
            <li>Publier des compétences visibles de tous les membres, avec votre tarif journalier.</li>
            <li>
              Devenir organisateur : une fois premium, un administrateur peut valider votre statut d’organisateur.
            </li>
          </ul>

          {isPremium ? (
            <>
              <Notice type="success">Vous êtes membre premium.</Notice>
              {!isOrganizerAlready && (
                <Notice type="info">
                  Pour devenir organisateur, un administrateur doit maintenant valider votre statut.
                </Notice>
              )}
            </>
          ) : (
            <>
              <Notice type="info">
                Le paiement par carte est simulé dans le cadre du TP : aucune carte n’est débitée et aucun numéro de
                carte n’est demandé.
              </Notice>
              <PremiumCheckout onPaid={reload} />
            </>
          )}
        </section>

        <section aria-labelledby="payments-title">
          <h2 id="payments-title" className="premium-layout__title">
            Historique des paiements
          </h2>
          {loading && <PageLoader />}
          {error && <Notice type="error" error={error} />}
          {payments?.length === 0 && (
            <EmptyState icon={Receipt} title="Aucun paiement">
              Vos paiements apparaîtront ici.
            </EmptyState>
          )}
          {payments?.length > 0 && <PaymentHistory payments={payments} />}
        </section>
      </div>
    </>
  )
}
