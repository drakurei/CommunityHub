import { useState } from 'react'
import { Search } from 'lucide-react'
import Button from '../common/Button'

const SELECTS = [
  { name: 'type', label: 'Lieu', options: [['', 'Tous'], ['presentiel', 'Sur place'], ['distanciel', 'En ligne']] },
  { name: 'price_type', label: 'Tarif', options: [['', 'Tous'], ['gratuit', 'Gratuit'], ['payant', 'Payant']] },
  { name: 'date_filter', label: 'Date', options: [['', 'Toutes'], ['upcoming', 'À venir'], ['past', 'Passés']] },
]

// Recherche et filtres de la liste. `values` vient de l'URL,
// `onChange(name, value)` met l'URL à jour.
export default function EventFilters({ values, categories, onChange }) {
  const [search, setSearch] = useState(values.q ?? '')

  const handleSubmit = (submitEvent) => {
    submitEvent.preventDefault()
    onChange('q', search.trim())
  }

  return (
    <form className="event-filters" onSubmit={handleSubmit} role="search">
      <div className="event-filters__search">
        <label className="field__label" htmlFor="event-search">
          Rechercher
        </label>
        <div className="event-filters__search-row">
          <input
            id="event-search"
            className="field__control"
            type="search"
            value={search}
            placeholder="Nom ou mot-clé"
            onChange={(changeEvent) => setSearch(changeEvent.target.value)}
          />
          <Button type="submit" variant="secondary">
            <Search size={16} strokeWidth={1.75} aria-hidden="true" />
            Rechercher
          </Button>
        </div>
      </div>

      <div className="event-filters__selects">
        <label className="event-filters__select">
          <span className="field__label">Catégorie</span>
          <select
            className="field__control"
            value={values.category_id ?? ''}
            onChange={(changeEvent) => onChange('category_id', changeEvent.target.value)}
          >
            <option value="">Toutes</option>
            {categories.map((category) => (
              <option key={category.id} value={String(category.id)}>
                {category.name}
              </option>
            ))}
          </select>
        </label>

        {SELECTS.map(({ name, label, options }) => (
          <label key={name} className="event-filters__select">
            <span className="field__label">{label}</span>
            <select
              className="field__control"
              value={values[name] ?? ''}
              onChange={(changeEvent) => onChange(name, changeEvent.target.value)}
            >
              {options.map(([value, optionLabel]) => (
                <option key={value} value={value}>
                  {optionLabel}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
    </form>
  )
}
