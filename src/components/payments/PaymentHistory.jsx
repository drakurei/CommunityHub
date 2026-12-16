import { formatDateTime, formatPrice } from '../../utils/formatters'

const METHOD_LABELS = {
  stripe: 'Carte (Stripe, simulé)',
  cheque: 'Chèque',
}

// Statut renvoyé par l'API ; un statut inconnu est affiché tel quel.
const STATUS_LABELS = {
  paid: 'Payé',
}

export default function PaymentHistory({ payments }) {
  return (
    <ul className="payment-list">
      {payments.map((payment, index) => (
        <li key={payment.id ?? index} className="payment-item">
          <span className="payment-item__date">{formatDateTime(payment.date) || 'Date inconnue'}</span>
          <span className="payment-item__amount">{formatPrice(payment.amount)}</span>
          <span>{METHOD_LABELS[payment.method] ?? payment.method ?? 'Méthode inconnue'}</span>
          <span className="payment-item__status">{STATUS_LABELS[payment.status] ?? payment.status ?? 'Statut inconnu'}</span>
        </li>
      ))}
    </ul>
  )
}
