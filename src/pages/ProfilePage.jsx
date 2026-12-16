import { useSelector } from 'react-redux'
import PageHeader from '../components/common/PageHeader'
import EarningsPanel from '../components/profile/EarningsPanel'
import ProfileForm from '../components/profile/ProfileForm'
import { selectCanCreateEvents, selectCurrentUser, selectIsPremium } from '../features/auth/authSlice'
import '../styles/pages/profile.css'

export default function ProfilePage() {
  const user = useSelector(selectCurrentUser)
  const isPremium = useSelector(selectIsPremium)
  const canCreateEvents = useSelector(selectCanCreateEvents)

  return (
    <div className="profile-page">
      <PageHeader eyebrow="Mon espace" title="Mon profil" lead="Modifiez vos informations personnelles." />
      {isPremium && <EarningsPanel userId={user.id} canCreateEvents={canCreateEvents} />}
      <ProfileForm user={user} />
    </div>
  )
}
