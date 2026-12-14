import { useCallback } from 'react'
import { useSelector } from 'react-redux'
import useFetch from '../../hooks/useFetch'
import { getUsers } from '../../services/userService'
import { getContacts } from '../../services/contactService'
import { selectCurrentUser, selectIsAuthenticated } from '../../features/auth/authSlice'

// Charge la liste des membres et, pour un utilisateur connecté, ses contacts.
// Chaque contact reçoit le membre correspondant (`member`) quand il est dans la liste.
export default function useContactsData() {
  const user = useSelector(selectCurrentUser)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const loadContacts = useCallback(() => getContacts(user?.id), [user?.id])

  const users = useFetch(getUsers)
  const contacts = useFetch(loadContacts, { enabled: isAuthenticated })

  const members = users.data ?? []
  const contactList = (contacts.data ?? []).map((contact) => ({
    ...contact,
    member: members.find((member) => Number(member.id) === contact.otherId) ?? null,
  }))

  return {
    members,
    contacts: contactList,
    loading: users.loading || contacts.loading,
    usersError: users.error,
    contactsError: contacts.error,
    reload: () => {
      users.reload()
      if (isAuthenticated) contacts.reload()
    },
    reloadContacts: contacts.reload,
  }
}
