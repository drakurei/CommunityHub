import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Wrench } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import PageLoader from '../components/common/PageLoader'
import EmptyState from '../components/common/EmptyState'
import Notice from '../components/common/Notice'
import SkillList from '../components/skills/SkillList'
import SkillForm from '../components/skills/SkillForm'
import PremiumRequired from '../components/common/PremiumRequired'
import useFetch from '../hooks/useFetch'
import { selectCurrentUser, selectIsPremium } from '../features/auth/authSlice'
import { notify } from '../features/notifications/notificationsSlice'
import { getSkills } from '../services/skillService'
import '../styles/pages/skills.css'

// Page connectée : les compétences de l'utilisateur et le formulaire de création.
export default function MySkillsPage() {
  const dispatch = useDispatch()
  const currentUser = useSelector(selectCurrentUser)
  const isPremium = useSelector(selectIsPremium)
  const userId = currentUser?.id

  const loadMySkills = useCallback(() => getSkills(userId), [userId])
  const { data: skills, error, loading, reload } = useFetch(loadMySkills, { enabled: Boolean(userId) })

  const handleCreated = (message) => {
    dispatch(notify({ type: 'success', message: message || 'Votre compétence a été publiée.' }))
    reload()
  }

  return (
    <>
      <PageHeader eyebrow="Mon espace" title="Mes compétences" lead="Les compétences que vous proposez aux autres membres." />

      <div className="skills-workspace">
        <section aria-labelledby="my-skills-list">
          <h2 id="my-skills-list" className="skills-workspace__title">
            Publiées
          </h2>
          {loading && <PageLoader />}
          {error && <Notice type="error" error={error} />}
          {skills?.length === 0 && (
            <EmptyState icon={Wrench} title="Aucune compétence">
              Vous n’avez pas encore publié de compétence.
            </EmptyState>
          )}
          {skills?.length > 0 && <SkillList skills={skills} />}
        </section>

        <section aria-labelledby="new-skill">
          <h2 id="new-skill" className="skills-workspace__title">
            Nouvelle compétence
          </h2>
          {isPremium ? <SkillForm onCreated={handleCreated} /> : (
            <PremiumRequired>
              Seuls les membres premium peuvent publier des compétences. Passez à l’offre premium pour proposer les
              vôtres avec un tarif journalier.
            </PremiumRequired>
          )}
        </section>
      </div>
    </>
  )
}
