import { useSelector } from 'react-redux'
import HomeHero from '../components/home/HomeHero'
import AgendaSection from '../components/home/AgendaSection'
import StepsSection from '../components/home/StepsSection'
import SkillsSection from '../components/home/SkillsSection'
import JoinSection from '../components/home/JoinSection'
import useFetch from '../hooks/useFetch'
import { getEvents } from '../services/eventService'
import { getSkills } from '../services/skillService'
import { selectIsAuthenticated } from '../features/auth/authSlice'
import '../styles/pages/home.css'

const loadUpcomingEvents = () => getEvents({ date_filter: 'upcoming' })
const loadSkills = () => getSkills()

export default function HomePage() {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const events = useFetch(loadUpcomingEvents)
  const skills = useFetch(loadSkills)

  const upcomingEvents = events.data ?? []

  return (
    <div className="home">
      <HomeHero isAuthenticated={isAuthenticated} nextEvent={upcomingEvents[0]} />
      <AgendaSection events={upcomingEvents.slice(0, 4)} loading={events.loading} error={events.error} />
      <StepsSection />
      <SkillsSection skills={(skills.data ?? []).slice(0, 3)} loading={skills.loading} error={skills.error} />
      {!isAuthenticated && <JoinSection />}
    </div>
  )
}
