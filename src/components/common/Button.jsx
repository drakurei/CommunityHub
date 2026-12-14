import { Link } from 'react-router-dom'

// Bouton unique de l'application. Avec `to`, il devient un lien de navigation.
export default function Button({
  variant = 'primary',
  size,
  block = false,
  loading = false,
  to,
  className = '',
  children,
  disabled,
  type = 'button',
  ...props
}) {
  const classes = [
    'button',
    `button--${variant}`,
    size && `button--${size}`,
    block && 'button--block',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} disabled={disabled || loading} aria-busy={loading} {...props}>
      {loading && <span className="button__spinner" aria-hidden="true" />}
      {children}
    </button>
  )
}
