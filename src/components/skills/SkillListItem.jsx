import { Link } from 'react-router-dom'
import { formatPrice } from '../../utils/formatters'

// Une compétence présentée comme une ligne de carnet : titre, description,
// tarif journalier et lien vers le profil de la personne qui la propose.
// Sur ce profil, `showOwner` vaut false : le lien ramènerait à la même page.
export default function SkillListItem({ skill, showOwner = true }) {
  const ownerName = skill.pseudo ?? skill.user_pseudo ?? skill.user?.pseudo
  const ownerId = skill.user_id ?? skill.user?.id

  return (
    <li className="skill-item">
      <div className="skill-item__main">
        <h3 className="skill-item__title">{skill.title}</h3>
        <p className="skill-item__description">{skill.description}</p>
        {showOwner && ownerId && (
          <Link to={`/members/${ownerId}`} className="skill-item__owner">
            Proposé par {ownerName ?? 'un membre'}
          </Link>
        )}
      </div>
      <p className="skill-item__price">
        <span className="tabular">{formatPrice(skill.daily_price)}</span>
        <span className="skill-item__unit">par jour</span>
      </p>
    </li>
  )
}
