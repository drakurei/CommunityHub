import { useMemo, useState } from 'react'
import { Wrench } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import PageLoader from '../components/common/PageLoader'
import EmptyState from '../components/common/EmptyState'
import Notice from '../components/common/Notice'
import SkillFilters from '../components/skills/SkillFilters'
import SkillList from '../components/skills/SkillList'
import useFetch from '../hooks/useFetch'
import { filterAndSortSkills } from '../features/skills/skillFilters'
import { getSkills } from '../services/skillService'
import '../styles/pages/skills.css'

const loadAllSkills = () => getSkills()

// Page publique : toutes les compétences proposées par les membres.
export default function SkillsPage() {
  const { data: skills, error, loading } = useFetch(loadAllSkills)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('default')

  const visibleSkills = useMemo(() => filterAndSortSkills(skills ?? [], query, sort), [skills, query, sort])

  return (
    <div className="page">
      <div className="page-container">
        <PageHeader
          eyebrow="Compétences"
          title="Compétences proposées"
          lead="Les membres premium indiquent ce qu’ils savent faire et leur tarif journalier."
        />

        {loading && <PageLoader />}
        {error && <Notice type="error" error={error} />}

        {skills && (
          <>
            <SkillFilters query={query} onQueryChange={setQuery} sort={sort} onSortChange={setSort} />
            {visibleSkills.length > 0 ? (
              <SkillList skills={visibleSkills} />
            ) : (
              <EmptyState icon={Wrench} title="Aucune compétence trouvée">
                {skills.length === 0
                  ? 'Personne n’a encore publié de compétence.'
                  : 'Aucune compétence ne correspond à votre recherche.'}
              </EmptyState>
            )}
          </>
        )}
      </div>
    </div>
  )
}
