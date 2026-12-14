import { useId } from 'react'
import { CircleAlert } from 'lucide-react'

// Habille un champ de formulaire : label, mention obligatoire/facultatif,
// aide et message d'erreur reliés au champ pour les lecteurs d'écran.
// `children` reçoit les attributs d'accessibilité à poser sur le contrôle.
export default function FormField({ label, error, hint, required = false, optional = false, full = false, children }) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined

  const controlProps = {
    id,
    className: 'field__control',
    'aria-invalid': error ? true : undefined,
    'aria-required': required || undefined,
    'aria-describedby': [hintId, errorId].filter(Boolean).join(' ') || undefined,
  }

  const classes = ['field', error && 'field--invalid', full && 'field--full'].filter(Boolean).join(' ')

  return (
    <div className={classes}>
      <label className="field__label" htmlFor={id}>
        {label}
        {required && (
          <span className="field__required" aria-hidden="true">
            *
          </span>
        )}
        {optional && <span className="field__optional">(facultatif)</span>}
      </label>
      {children(controlProps)}
      {hint && !error && (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="field__error" role="alert">
          <CircleAlert size={14} strokeWidth={1.75} aria-hidden="true" />
          {error.message}
        </p>
      )}
    </div>
  )
}
