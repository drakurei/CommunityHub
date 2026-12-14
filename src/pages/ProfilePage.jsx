import { useSelector } from 'react-redux'
import PageHeader from '../components/common/PageHeader'
import ProfileForm from '../components/profile/ProfileForm'
import { selectCurrentUser } from '../features/auth/authSlice'
import '../styles/pages/profile.css'

export default function ProfilePage() {
  const user = useSelector(selectCurrentUser)

  return (
    <div className="profile-page">
      <PageHeader eyebrow="Mon espace" title="Mon profil" lead="Modifiez vos informations personnelles." />
      <ProfileForm user={user} />
    </div>
  )
}
