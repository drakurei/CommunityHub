import { useState } from 'react'
import { useDispatch } from 'react-redux'
import Button from '../common/Button'
import Notice from '../common/Notice'
import PaymentMethodChoice from './PaymentMethodChoice'
import { notify } from '../../features/notifications/notificationsSlice'
import { userUpdated } from '../../features/auth/authSlice'
import { PAYMENT_METHODS, PREMIUM_PRICE, payPremium } from '../../services/paymentService'
import { getMe } from '../../services/userService'
import { toSerializableError } from '../../utils/apiErrors'
import { formatPrice } from '../../utils/formatters'

// Le succès n'est annoncé qu'après la réponse de l'API.
export default function PremiumCheckout({ onPaid }) {
  const dispatch = useDispatch()
  const [method, setMethod] = useState(PAYMENT_METHODS.STRIPE)
  const [submitting, setSubmitting] = useState(false)
  const [apiError, setApiError] = useState(null)

  const refreshProfile = async () => {
    try {
      dispatch(userUpdated(await getMe()))
    } catch {
      dispatch(notify({ type: 'info', message: 'Paiement enregistré, mais votre profil n’a pas pu être rechargé.' }))
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setApiError(null)
    setSubmitting(true)
    try {
      const payload = await payPremium(method)
      dispatch(notify({ type: 'success', message: payload.message || 'Votre paiement a été enregistré.' }))
      await refreshProfile()
      onPaid()
    } catch (error) {
      setApiError(toSerializableError(error))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="premium-checkout" onSubmit={handleSubmit}>
      {apiError && <Notice type="error" error={apiError} />}
      <PaymentMethodChoice value={method} onChange={setMethod} disabled={submitting} />
      <Button type="submit" loading={submitting}>
        {method === PAYMENT_METHODS.CHEQUE ? 'Déclarer mon chèque' : 'Payer'} {formatPrice(PREMIUM_PRICE)}
      </Button>
    </form>
  )
}
