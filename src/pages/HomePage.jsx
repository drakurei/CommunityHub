import { useSelector } from 'react-redux'
import { ArrowRight, CalendarHeart, HeartHandshake, Lightbulb, MessagesSquare } from 'lucide-react'
import Button from '../components/common/Button'
import EmptyState from '../components/common/EmptyState'
import HomeHero from '../components/home/HomeHero'
import EventCard from '../components/events/EventCard'
import SkillListItem from '../components/skills/SkillListItem'
import useFetch from '../hooks/useFetch'
import { getEvents } from '../services/eventService'
import { getSkills } from '../services/skillService'
import { selectIsAuthenticated } from '../features/auth/authSlice'
import '../styles/pages/home.css'

const loadUpcomingEvents = () => getEvents({ date_filter: 'upcoming' })
const loadSkills = () => getSkills()

function UpcomingEvents({ events, loading, error }) {
  if (loading) {
    return (
      <div className="event-grid" aria-hidden="true">
        {[0, 1, 2].map((index) => (
          <div key={index} className="skeleton" style={{ height: 320, borderRadius: 'var(--radius-lg)' }} />
        ))}
      </div>
    )
  }

  if (events.length === 0) {
    return (
      <div className="events-empty">
        <img src="/images/soiree-jeux.webp" alt="" loading="lazy" />
        <div className="events-empty__text">
          <p className="events-empty__title">
            {error ? 'Le programme est momentanément indisponible' : 'Le prochain rendez-vous reste à inventer'}
          </p>
          <p>
            {error
              ? 'Les événements n’ont pas pu être chargés. Réessayez dans quelques instants.'
              : 'Aucun événement à venir pour le moment. Les organisateurs publient leurs propositions ici.'}
          </p>
          <Button to="/events/create" variant="light" size="sm">
            Proposer un événement
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="event-grid">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  )
}

export default function HomePage() {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const events = useFetch(loadUpcomingEvents)
  const skills = useFetch(loadSkills)

  const upcomingEvents = events.data ?? []
  const latestSkills = (skills.data ?? []).slice(0, 3)

  return (
    <>
      <HomeHero isAuthenticated={isAuthenticated} nextEvent={upcomingEvents[0]} />

      <section className="home-section" aria-labelledby="events-title">
        <div className="page-container">
          <div className="section-head">
            <div>
              <p className="section-head__eyebrow">Agenda</p>
              <h2 id="events-title">Les prochains rendez-vous</h2>
            </div>
            <Button to="/events" variant="secondary" size="sm">
              Tout l’agenda
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Button>
          </div>
          <UpcomingEvents events={upcomingEvents.slice(0, 3)} loading={events.loading} error={events.error} />
        </div>
      </section>

      <section className="home-section home-section--tight" aria-labelledby="why-title">
        <div className="page-container">
          <h2 id="why-title" className="visually-hidden">
            Ce que propose CommunityHub
          </h2>
          <div className="bento">
            <article className="bento__tile bento__tile--photo">
              <img src="/images/transmission-poterie.webp" alt="" loading="lazy" />
              <div className="bento__overlay">
                <Lightbulb size={24} strokeWidth={1.75} aria-hidden="true" />
                <h3>Partager ce que l’on sait</h3>
                <p>
                  Les membres premium publient leurs compétences avec un tarif journalier. Chacun peut consulter
                  leur profil et les contacter.
                </p>
              </div>
            </article>
            <article className="bento__tile bento__tile--coral">
              <CalendarHeart size={28} strokeWidth={1.75} aria-hidden="true" />
              <h3>Se retrouver</h3>
              <p>Ateliers, soirées jeux, sorties : sur place ou en ligne, gratuits ou payants.</p>
            </article>
            <article className="bento__tile bento__tile--rose">
              <MessagesSquare size={28} strokeWidth={1.75} aria-hidden="true" />
              <h3>Garder le lien</h3>
              <p>Une fois la demande de contact acceptée, échangez par message privé.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="home-section" aria-labelledby="skills-title">
        <div className="page-container home-skills">
          <img
            className="home-skills__photo"
            src="/images/mains-argile.webp"
            alt="Deux paires de mains façonnent ensemble un pot sur un tour de potier"
            loading="lazy"
          />
          <div>
            <p className="section-head__eyebrow">Compétences</p>
            <h2 id="skills-title">Ce que les membres savent faire</h2>

            {skills.loading && <div className="skeleton mt-4" style={{ height: 200 }} aria-hidden="true" />}

            {!skills.loading && latestSkills.length > 0 && (
              <ul className="skill-list">
                {latestSkills.map((skill) => (
                  <SkillListItem key={skill.id} skill={skill} />
                ))}
              </ul>
            )}

            {!skills.loading && latestSkills.length === 0 && (
              <div className="mt-4">
                <EmptyState icon={Lightbulb} title="Les premières compétences arrivent">
                  {skills.error
                    ? 'Les compétences n’ont pas pu être chargées pour le moment.'
                    : 'Les membres premium peuvent publier ce qu’ils savent faire et à quel tarif.'}
                </EmptyState>
              </div>
            )}

            <Button to="/skills" variant="ghost" className="mt-3">
              Toutes les compétences
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {!isAuthenticated && (
        <section className="home-section home-section--tight">
          <div className="page-container">
            <div className="join-band">
              <div className="join-band__text">
                <HeartHandshake size={32} strokeWidth={1.75} aria-hidden="true" />
                <h2>Votre place est déjà prête</h2>
                <p>Créez votre compte en quelques minutes, comme membre ou comme organisateur.</p>
                <div className="join-band__actions">
                  <Button to="/register" variant="light">
                    Créer mon compte
                  </Button>
                  <Button to="/login" variant="outline-light">
                    J’ai déjà un compte
                  </Button>
                </div>
              </div>
              <img src="/images/discussion-atelier.webp" alt="" loading="lazy" />
            </div>
          </div>
        </section>
      )}
    </>
  )
}
