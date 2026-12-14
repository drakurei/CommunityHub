import { Search } from 'lucide-react'
import { SORT_OPTIONS } from '../../features/skills/skillFilters'

export default function SkillFilters({ query, onQueryChange, sort, onSortChange }) {
  return (
    <div className="skill-filters">
      <label className="skill-filters__search">
        <span className="skill-filters__label">Rechercher</span>
        <span className="skill-filters__input">
          <Search size={16} strokeWidth={1.75} aria-hidden="true" />
          <input
            type="search"
            className="field__control"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Un titre ou un mot de la description"
          />
        </span>
      </label>
      <label className="skill-filters__sort">
        <span className="skill-filters__label">Trier par</span>
        <select className="field__control" value={sort} onChange={(event) => onSortChange(event.target.value)}>
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
