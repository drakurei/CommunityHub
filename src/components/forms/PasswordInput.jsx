import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

// Champ mot de passe avec un bouton pour afficher ou masquer la saisie.
// Les props (dont la ref de React Hook Form) sont transmises à l'input.
export default function PasswordInput({ toggleLabel = 'le mot de passe', ...props }) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="password-input">
      <input {...props} type={visible ? 'text' : 'password'} />
      <button
        type="button"
        className="password-input__toggle"
        onClick={() => setVisible((current) => !current)}
        aria-label={`${visible ? 'Masquer' : 'Afficher'} ${toggleLabel}`}
        aria-pressed={visible}
      >
        {visible ? <EyeOff size={18} strokeWidth={1.5} /> : <Eye size={18} strokeWidth={1.5} />}
      </button>
    </div>
  )
}
