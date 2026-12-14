import { LogIn } from 'lucide-react'
import Button from '../common/Button'
import EmptyState from '../common/EmptyState'

export default function LoginInvitation({ text }) {
  return (
    <EmptyState
      icon={LogIn}
      title="Connectez-vous pour voir cette page"
      action={
        <Button to="/login" size="sm">
          Se connecter
        </Button>
      }
    >
      {text}
    </EmptyState>
  )
}
