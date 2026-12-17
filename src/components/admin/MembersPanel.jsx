import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Users } from 'lucide-react'
import EmptyState from '../common/EmptyState'
import Notice from '../common/Notice'
import PageLoader from '../common/PageLoader'
import MemberRow from './MemberRow'
import useFetch from '../../hooks/useFetch'
import { selectCurrentUser } from '../../features/auth/authSlice'
import { notify } from '../../features/notifications/notificationsSlice'
import { getUsers } from '../../services/userService'
import { toSearchText } from '../../utils/text'

function matches(member, search) {
  const text = [member.pseudo, member.firstname, member.lastname, member.email].join(' ')
  return toSearchText(text).includes(toSearchText(search))
}

export default function MembersPanel() {
  const dispatch = useDispatch()
  const currentUser = useSelector(selectCurrentUser)
  const { data, error, loading, reload } = useFetch(getUsers)
  const [search, setSearch] = useState('')

  const members = (data ?? []).filter((member) => matches(member, search))

  // Le statut affiché vient de la liste rechargée après la réponse de l'API
  const handleChanged = async (member, statusId, message) => {
    dispatch(notify({ type: 'success', message: message || `Statut de ${member.pseudo} mis à jour.` }))
    await reload()
  }

  return (
    <section aria-labelledby="members-title">
      <h2 id="members-title" className="admin-section-title">
        Membres
      </h2>
      <div className="field admin-search">
        <label className="field__label" htmlFor="member-search">
          Rechercher un membre
        </label>
        <input
          id="member-search"
          className="field__control"
          type="search"
          placeholder="Pseudo, nom ou e-mail"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      {error && <Notice type="error" error={error} />}
      {loading && !data && <PageLoader label="Chargement des membres" />}
      {data && members.length === 0 && (
        <EmptyState icon={Users} title="Aucun membre trouvé">
          {search ? 'Aucun membre ne correspond à cette recherche.' : 'La liste est vide.'}
        </EmptyState>
      )}
      {members.length > 0 && (
        <ul className="member-list">
          {members.map((member) => (
            <MemberRow
              key={member.id}
              member={member}
              isSelf={Number(member.id) === Number(currentUser?.id)}
              onChanged={handleChanged}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
