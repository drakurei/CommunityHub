import { Link } from 'react-router-dom'
import BrandMark from './BrandMark'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="site-footer__grid">
          <div>
            <Link to="/" className="brand">
              <BrandMark />
              CommunityHub
            </Link>
            <p className="mt-3" style={{ maxWidth: '36ch' }}>
              Des rencontres près de chez vous, des savoir-faire partagés entre membres.
            </p>
          </div>
          <div>
            <p className="site-footer__title">Découvrir</p>
            <ul>
              <li><Link to="/events">Événements</Link></li>
              <li><Link to="/skills">Compétences</Link></li>
              <li><Link to="/contacts">Membres</Link></li>
            </ul>
          </div>
          <div>
            <p className="site-footer__title">Participer</p>
            <ul>
              <li><Link to="/register">Créer un compte</Link></li>
              <li><Link to="/premium">Offre premium</Link></li>
              <li><Link to="/contact">Nous écrire</Link></li>
            </ul>
          </div>
        </div>
        <p className="site-footer__bottom">CommunityHub · Projet de TP</p>
      </div>
    </footer>
  )
}
