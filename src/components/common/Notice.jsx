import { CircleAlert, CircleCheck, Info } from 'lucide-react'
import { listErrorDetails } from '../../utils/apiErrors'

const ICONS = {
  error: CircleAlert,
  success: CircleCheck,
  info: Info,
}

// Message d'état dans la page. Pour une erreur d'API, passer `error`
// (objet { message, errors }) : les détails de validation sont listés.
export default function Notice({ type = 'info', title, error, children }) {
  const Icon = ICONS[type]
  const details = error ? listErrorDetails(error.errors) : []

  return (
    <div className={`notice notice--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
      <div>
        {title && <strong>{title} </strong>}
        {error?.message ?? children}
        {details.length > 0 && (
          <ul>
            {details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
