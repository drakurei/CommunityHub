import { ArrowRight, Lightbulb } from 'lucide-react'
import Button from '../common/Button'
import EmptyState from '../common/EmptyState'
import SkillListItem from '../skills/SkillListItem'
import HomePanel from './HomePanel'

// Compétences : la liste dans une carte blanche, la photo déborde
// au-dessus du panneau pour casser la ligne droite entre les sections.
export default function SkillsSection({ skills, loading, error }) {
  return (
    <HomePanel tone="blush" labelledBy="skills-title" className="home-panel--with-overflow">
      <div className="skills-showcase">
        <div className="skills-showcase__card">
          <p className="panel-eyebrow">Compétences</p>
          <h2 id="skills-title" className="panel-title">
            Ce que les membres savent faire
          </h2>

          {loading && <div className="skeleton mt-4" style={{ height: 200 }} aria-hidden="true" />}

          {!loading && skills.length > 0 && (
            <ul className="skill-list">
              {skills.map((skill) => (
                <SkillListItem key={skill.id} skill={skill} />
              ))}
            </ul>
          )}

          {!loading && skills.length === 0 && (
            <div className="mt-4">
              <EmptyState icon={Lightbulb} title="Les premières compétences arrivent">
                {error
                  ? 'Les compétences n’ont pas pu être chargées pour le moment.'
                  : 'Les membres premium peuvent publier ce qu’ils savent faire et à quel tarif.'}
              </EmptyState>
            </div>
          )}

          <Button to="/skills" variant="ghost" className="mt-4">
            Toutes les compétences
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </Button>
        </div>

        <img
          className="skills-showcase__photo"
          src="/images/mains-argile.webp"
          alt="Deux paires de mains façonnent ensemble un pot sur un tour de potier"
          loading="lazy"
        />
      </div>
    </HomePanel>
  )
}
