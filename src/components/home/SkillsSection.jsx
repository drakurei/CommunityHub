import { ArrowRight, Lightbulb } from 'lucide-react'
import Button from '../common/Button'
import EmptyState from '../common/EmptyState'
import SkillListItem from '../skills/SkillListItem'
import HomeSection from './HomeSection'
import RevealHeading from './RevealHeading'

// Compétences : titre à gauche, liste en lignes à droite.
export default function SkillsSection({ skills, loading, error }) {
  return (
    <HomeSection tone="light" labelledBy="skills-title">
      <div className="skills-split">
        <div className="skills-split__head">
          <p className="section-intro__eyebrow">Compétences</p>
          <RevealHeading id="skills-title" className="skills-split__title">
            Ce que les membres savent faire
          </RevealHeading>
          <Button to="/skills" variant="secondary">
            Toutes les compétences
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </Button>
        </div>

        <div>
          {loading && <div className="skeleton" style={{ height: 240 }} aria-hidden="true" />}

          {!loading && skills.length > 0 && (
            <ul className="skill-list">
              {skills.map((skill) => (
                <SkillListItem key={skill.id} skill={skill} />
              ))}
            </ul>
          )}

          {!loading && skills.length === 0 && (
            <EmptyState icon={Lightbulb} title="Les premières compétences arrivent">
              {error
                ? 'Les compétences n’ont pas pu être chargées pour le moment.'
                : 'Les membres premium peuvent publier ce qu’ils savent faire et à quel tarif.'}
            </EmptyState>
          )}
        </div>
      </div>
    </HomeSection>
  )
}
