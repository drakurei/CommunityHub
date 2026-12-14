import { Link } from 'react-router-dom'
import Notice from '../common/Notice'

// Un bloc du tableau de bord : titre, lien facultatif, puis chargement,
// erreur (avec « Réessayer ») ou contenu. Chaque bloc est indépendant.
export default function DashboardBlock({ title, link, linkLabel, state, children }) {
  const { loading, error, reload } = state

  return (
    <section className="dash-block" aria-label={title}>
      <header className="dash-block__header">
        <h2 className="dash-block__title">{title}</h2>
        {link && (
          <Link to={link} className="dash-block__link">
            {linkLabel}
          </Link>
        )}
      </header>

      {loading && <div className="skeleton dash-block__skeleton" role="status" aria-label="Chargement" />}

      {!loading && error && (
        <div className="dash-block__error">
          <Notice type="error" error={error} />
          <button type="button" className="dash-block__retry" onClick={reload}>
            Réessayer
          </button>
        </div>
      )}

      {!loading && !error && children}
    </section>
  )
}
