import Button from '../components/common/Button'

export default function NotFoundPage() {
  return (
    <section className="page page--narrow">
      <div className="page-container">
        <p className="page-header__eyebrow">Erreur 404</p>
        <h1>Cette page n’existe pas</h1>
        <p className="page-header__lead">Le lien est peut-être incomplet, ou la page a été déplacée.</p>
        <div className="d-flex flex-wrap gap-3 mt-5">
          <Button to="/">Retour à l’accueil</Button>
          <Button to="/events" variant="secondary">
            Voir les événements
          </Button>
        </div>
      </div>
    </section>
  )
}
