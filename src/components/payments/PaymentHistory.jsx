import { formatDateTime, formatPrice } from '../../utils/formatters'

const METHOD_LABELS = {
  stripe: 'Carte (Stripe, simulé)',
  cheque: 'Chèque',
}

export default function PaymentHistory({ payments }) {
  return (
    <ul className="payment-list">
      {payments.map((payment, index) => (
        <li key={payment.id ?? index} className="payment-item">
          <span className="payment-item__date">{formatDateTime(payment.date) || 'Date inconnue'}</span>
          <span className="payment-item__amount">{formatPrice(payment.amount)}</span>
          <span>{METHOD_LABELS[payment.method] ?? payment.method ?? 'Méthode inconnue'}</span>
          <span className="payment-item__status">{payment.status ?? 'Statut inconnu'}</span>
        </li>
      ))}
    </ul>
  )
}
