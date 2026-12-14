import { api } from './api'
import { toList } from '../utils/apiData'

export const PREMIUM_PRICE = 19.99

export const PAYMENT_METHODS = {
  STRIPE: 'stripe',
  CHEQUE: 'cheque',
}

// Le montant est toujours celui de l'offre : il n'est pas saisi par l'utilisateur.
export async function payPremium(paymentMethod) {
  return api.post('/payments/premium.php', {
    payment_method: paymentMethod,
    amount: PREMIUM_PRICE,
  })
}

// Noms de champs à vérifier quand l'API répondra.
function normalizePayment(payment) {
  return {
    id: payment.id,
    date: payment.created_at ?? payment.date ?? payment.paid_at,
    amount: payment.amount,
    method: payment.payment_method ?? payment.method,
    status: payment.status ?? payment.payment_status,
  }
}

export async function getPayments() {
  const payload = await api.get('/payments/index.php')
  return toList(payload.data, 'payments').map(normalizePayment)
}
