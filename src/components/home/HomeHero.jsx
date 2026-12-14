import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import Button from '../common/Button'
import DateStub from '../events/DateStub'

const EASE = [0.22, 1, 0.36, 1]

// Le prochain rendez-vous réel, posé sur le collage photo comme un billet.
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

export default function HomeHero({ isAuthenticated, nextEvent }) {
  return (
    <section className="home-hero">
      <div className="page-container home-hero__grid">
        <motion.div
          className="home-hero__text"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <p className="home-hero__eyebrow">Réseau d’entraide entre membres</p>
          <h1 className="home-hero__title">
            Rencontrer du monde, apprendre <em>ensemble</em>
          </h1>
          <p className="home-hero__lead">
            Ateliers, soirées, savoir-faire partagés : CommunityHub réunit des personnes qui organisent, transmettent
            et restent en contact entre deux rencontres.
          </p>
          <div className="home-hero__actions">
            {isAuthenticated ? (
              <Button to="/dashboard" variant="light">
                Mon tableau de bord
              </Button>
            ) : (
              <Button to="/register" variant="light">
                Rejoindre la communauté
              </Button>
            )}
            <Button to="/events" variant="outline-light">
              Voir les événements
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="hero-collage"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
        >
          <img
            className="hero-collage__main"
            src="/images/atelier-vegetal.webp"
            alt="Un groupe de personnes compose des bouquets de verdure autour d'une grande table"
            width="760"
            height="900"
            fetchPriority="high"
          />
          <img
            className="hero-collage__second"
            src="/images/atelier-peinture.webp"
            alt="Trois femmes peignent et bricolent ensemble à une table"
            width="1000"
            height="667"
            loading="lazy"
          />
          {nextEvent && <NextEventTicket event={nextEvent} />}
        </motion.div>
      </div>
    </section>
  )
}
