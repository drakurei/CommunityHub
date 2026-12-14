import { useSelector } from 'react-redux'
import { motion } from 'motion/react'
import { ArrowRight, Lightbulb } from 'lucide-react'
import Button from '../components/common/Button'
import EmptyState from '../components/common/EmptyState'
import ProgramBoard from '../components/home/ProgramBoard'
import SkillListItem from '../components/skills/SkillListItem'
import useFetch from '../hooks/useFetch'
import { getEvents } from '../services/eventService'
import { getSkills } from '../services/skillService'
import { selectIsAuthenticated } from '../features/auth/authSlice'
import '../styles/pages/home.css'

const loadUpcomingEvents = () => getEvents({ date_filter: 'upcoming' })
const loadSkills = () => getSkills()

const PILLARS = [
  {
    title: 'Se retrouver',
    text: 'Ateliers, soirées jeux, sorties : les organisateurs proposent des événements sur place ou en ligne, gratuits ou payants.',
  },
  {
    title: 'Partager ce que l’on sait',
    text: 'Les membres premium publient leurs compétences avec un tarif journalier. Chacun peut consulter leur profil et les contacter.',
  },
  {
    title: 'Garder le lien',
    text: 'Ajoutez des membres à vos contacts. Une fois la demande acceptée, vous pouvez échanger par message privé.',
  },
]

export default function HomePage() {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const events = useFetch(loadUpcomingEvents)
  const skills = useFetch(loadSkills)

  const nextEvents = (events.data ?? []).slice(0, 3)
  const latestSkills = (skills.data ?? []).slice(0, 4)

  return (
    <>
      <section className="home-hero">
        <div className="page-container home-hero__grid">
          <motion.div
            className="home-hero__text"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="home-hero__eyebrow">Réseau d’entraide entre membres</p>
            <h1 className="home-hero__title">
              Rencontrer du monde, <em>apprendre</em> les uns des autres
            </h1>
            <p className="home-hero__lead">
              CommunityHub réunit des personnes qui organisent des événements, proposent leurs savoir-faire et
              restent en contact entre deux rencontres.
            </p>
            <div className="home-hero__actions">
              {isAuthenticated ? (
                <Button to="/dashboard">Mon tableau de bord</Button>
              ) : (
                <Button to="/register">Rejoindre la communauté</Button>
              )}
              <Button to="/events" variant="ghost">
                Voir les événements
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Button>
            </div>
          </motion.div>

          <ProgramBoard events={nextEvents} loading={events.loading} error={events.error} />
        </div>
      </section>

      <section className="home-pillars" aria-labelledby="pillars-title">
        <div className="page-container home-pillars__grid">
          <div>
            <h2 id="pillars-title">Une communauté qui fonctionne à l’échange</h2>
            <p className="home-pillars__intro">
              Pas de vitrine, pas d’algorithme : des membres, leurs propositions et des façons simples de se
              joindre.
            </p>
          </div>
          <ol className="home-pillars__list">
            {PILLARS.map((pillar, index) => (
              <li key={pillar.title} className="pillar">
                <span className="pillar__number">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="pillar__title">{pillar.title}</h3>
                  <p className="pillar__text">{pillar.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-skills" aria-labelledby="skills-title">
        <div className="page-container">
          <div className="section-head">
            <h2 id="skills-title">Ce que les membres savent faire</h2>
            <Button to="/skills" variant="ghost">
              Toutes les compétences
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Button>
          </div>

          {skills.loading && <div className="skeleton" style={{ height: 160 }} aria-hidden="true" />}

          {!skills.loading && latestSkills.length > 0 && (
            <ul className="skill-list">
              {latestSkills.map((skill) => (
                <SkillListItem key={skill.id} skill={skill} />
              ))}
            </ul>
          )}

          {!skills.loading && latestSkills.length === 0 && (
            <EmptyState icon={Lightbulb} title="Les premières compétences arrivent">
              {skills.error
                ? "Les compétences n'ont pas pu être chargées pour le moment."
                : 'Les membres premium peuvent publier ce qu’ils savent faire et à quel tarif.'}
            </EmptyState>
          )}
        </div>
      </section>

      {!isAuthenticated && (
        <section className="home-join">
          <div className="page-container home-join__inner">
            <div>
              <h2>Votre place est déjà prête</h2>
              <p>Créez votre compte en quelques minutes, comme membre ou comme organisateur.</p>
            </div>
            <div className="home-join__actions">
              <Button to="/register">Créer mon compte</Button>
              <Button to="/login" variant="secondary">
                J’ai déjà un compte
              </Button>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
