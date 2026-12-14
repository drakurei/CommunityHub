import { PAYMENT_METHODS } from '../../services/paymentService'

const OPTIONS = [
  {
    value: PAYMENT_METHODS.STRIPE,
    label: 'Carte (Stripe, simulé)',
    hint: 'Paiement simulé pour le TP : aucune carte n’est demandée ni débitée.',
  },
  {
    value: PAYMENT_METHODS.CHEQUE,
    label: 'Chèque',
    hint: 'L’activation du statut premium peut dépendre de la réception du chèque.',
  },
]

export default function PaymentMethodChoice({ value, onChange, disabled }) {
  return (
    <fieldset className="payment-methods" disabled={disabled}>
      <legend className="payment-methods__legend">Mode de paiement</legend>
      {OPTIONS.map((option) => (
        <label key={option.value} className="payment-method">
          <input
            type="radio"
            name="payment_method"
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
          />
          <span>
            <span className="payment-method__label">{option.label}</span>
            <span className="payment-method__hint">{option.hint}</span>
          </span>
        </label>
      ))}
    </fieldset>
  )
}
