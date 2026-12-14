import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import Button from '../common/Button'
import DateStub from '../events/DateStub'
import { publicAsset } from '../../utils/assets'

const EASE = [0.22, 1, 0.36, 1]

// Le prochain rendez-vous réel, posé sur la photo comme un billet.
function NextEventTicket({ event }) {
  return (
    <Link to={`/events/${event.id}`} className="hero-ticket">
      <DateStub date={event.start_date} />
      <span className="hero-ticket__text">
        <span className="hero-ticket__label">Prochain rendez-vous</span>
        <span className="hero-ticket__name">{event.name}</span>
      </span>
    </Link>
  )
}

// Haut de page : un cadre clair posé sur fond rose, titre puis photo.
export default function HomeHero({ isAuthenticated, nextEvent }) {
  return (
    <section className="home-hero">
      <div className="page-container home-hero__inner">
        <motion.div
          className="hero-frame"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <h1 className="hero-frame__title">Rencontrer du monde, apprendre ensemble</h1>

          <div className="hero-frame__row">
            <p className="hero-frame__lead">
              Ateliers, soirées et savoir-faire partagés entre membres, près de chez vous.
            </p>
            <div className="hero-frame__actions">
              {isAuthenticated ? (
                <Button to="/dashboard">Mon tableau de bord</Button>
              ) : (
                <Button to="/register">Rejoindre la communauté</Button>
              )}
              <Button to="/events" variant="secondary">
                Les événements
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="hero-frame__media">
            <img
              src={publicAsset('/images/atelier-vegetal.webp')}
              alt="Un groupe de personnes compose des bouquets de verdure autour d'une grande table"
              width="1600"
              height="900"
              fetchPriority="high"
            />
            {nextEvent && <NextEventTicket event={nextEvent} />}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
