import { useState } from 'react'
import { Search, Users } from 'lucide-react'
import EmptyState from '../common/EmptyState'
import MemberRow from './MemberRow'
import { toSearchText } from '../../utils/text'
import { getDisplayName } from '../../utils/userRoles'

function matches(member, term) {
  return toSearchText([getDisplayName(member), member.pseudo, member.city].join(' ')).includes(term)
}

// Annuaire des membres avec recherche par nom, pseudo ou ville (côté client).
export default function MemberDirectory({ members, currentUserId }) {
  const [search, setSearch] = useState('')
  const term = toSearchText(search)
  const visible = members.filter((member) => matches(member, term))

  return (
    <section aria-label="Annuaire des membres">
      <div className="directory-search">
        <Search size={18} strokeWidth={1.5} aria-hidden="true" />
        <input
          type="search"
          className="field__control"
          placeholder="Rechercher par nom, pseudo ou ville"
          aria-label="Rechercher un membre"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      <p className="directory-count">
        {visible.length} membre{visible.length > 1 ? 's' : ''}
      </p>
      {visible.length === 0 ? (
        <EmptyState icon={Users} title="Aucun membre trouvé">
          {term ? 'Essayez un autre nom, pseudo ou une autre ville.' : "L'annuaire est vide pour le moment."}
        </EmptyState>
      ) : (
        <ul className="member-list">
          {visible.map((member) => (
            <MemberRow key={member.id} member={member} isSelf={Number(member.id) === Number(currentUserId)} />
          ))}
        </ul>
      )}
    </section>
  )
}
