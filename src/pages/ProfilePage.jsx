import { useSelector } from 'react-redux'
import PageHeader from '../components/common/PageHeader'
import EarningsPanel from '../components/profile/EarningsPanel'
import ProfileForm from '../components/profile/ProfileForm'
import { selectCurrentUser, selectIsPremium } from '../features/auth/authSlice'
import '../styles/pages/profile.css'

export default function ProfilePage() {
  const user = useSelector(selectCurrentUser)
  const isPremium = useSelector(selectIsPremium)

  return (
    <div className="profile-page">
      <PageHeader eyebrow="Mon espace" title="Mon profil" lead="Modifiez vos informations personnelles." />
      {isPremium && <EarningsPanel userId={user.id} />}
      <ProfileForm user={user} />
    </div>
  )
}
