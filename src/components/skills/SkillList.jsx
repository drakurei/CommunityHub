import SkillListItem from './SkillListItem'

export default function SkillList({ skills }) {
  return (
    <ul className="skill-list">
      {skills.map((skill) => (
        <SkillListItem key={skill.id ?? skill.title} skill={skill} />
      ))}
    </ul>
  )
}
