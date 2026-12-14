import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link, Navigate } from 'react-router-dom'
import { MailCheck } from 'lucide-react'
import AuthLayout from '../components/auth/AuthLayout'
import RegisterForm from '../components/auth/RegisterForm'
import Button from '../components/common/Button'
import { selectIsAuthenticated } from '../features/auth/authSlice'
import '../styles/pages/auth.css'
import { publicAsset } from '../utils/assets'

const ASIDE_ITEMS = [
  'Inscrivez-vous aux événements proposés par les organisateurs',
  'Ajoutez des membres à vos contacts et échangez avec eux',
  'Passez premium pour proposer vos compétences',
]

function RegistrationSuccess({ message }) {
  return (
    <div className="register-success" role="status">
      <span className="register-success__icon" aria-hidden="true">
        <MailCheck size={24} strokeWidth={1.5} />
      </span>
      <h2>Vérifiez votre boîte mail</h2>
      <p>{message || 'Votre compte a été créé.'}</p>
      <p>Un e-mail de confirmation vous a été envoyé. Suivez le lien qu’il contient, puis connectez-vous.</p>
      <Button to="/login">Aller à la connexion</Button>
    </div>
  )
}

export default function RegisterPage() {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const [successMessage, setSuccessMessage] = useState(null)

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <AuthLayout
      title="Créer un compte"
      intro="Quelques informations pour que les autres membres sachent qui vous êtes."
      asideTitle="Rejoindre la communauté"
      asideItems={ASIDE_ITEMS}
      image={publicAsset('/images/discussion-atelier.webp')}
    >
      {successMessage !== null ? (
        <RegistrationSuccess message={successMessage} />
      ) : (
        <>
          <RegisterForm
            onSuccess={(message) => {
              setSuccessMessage(message ?? '')
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
          <p className="auth-panel__switch">
            Déjà membre ? <Link to="/login">Se connecter</Link>
          </p>
        </>
      )}
    </AuthLayout>
  )
}
