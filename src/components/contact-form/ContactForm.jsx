import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Button from '../common/Button'
import Notice from '../common/Notice'
import FormField from '../forms/FormField'

const required = (message) => ({ required: message, validate: (value) => value.trim() !== '' || message })

// Le message est mis en forme pour pouvoir être collé dans un e-mail
function formatMessage({ lastname, firstname, subject, message }) {
  return `Nom : ${lastname}\nPrénom : ${firstname}\nSujet : ${subject}\n\n${message}`
}

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(null)
  const [copyState, setCopyState] = useState(null)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { lastname: '', firstname: '', subject: '', message: '' } })

  // Aucun endpoint n'existe : on ne peut que garder le texte pour l'utilisateur
  const onSubmit = (values) => {
    setCopyState(null)
    setSubmitted(formatMessage(values))
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(submitted)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="field--full">
        <Notice type="info">
          L’envoi des messages n’est pas encore relié au serveur. Votre message ne sera pas transmis en ligne.
        </Notice>
      </div>

      <FormField label="Nom" error={errors.lastname} required>
        {(props) => <input {...props} type="text" autoComplete="family-name" {...register('lastname', required('Indiquez votre nom.'))} />}
      </FormField>

      <FormField label="Prénom" error={errors.firstname} required>
        {(props) => <input {...props} type="text" autoComplete="given-name" {...register('firstname', required('Indiquez votre prénom.'))} />}
      </FormField>

      <FormField label="Sujet" error={errors.subject} required full>
        {(props) => (
          <input
            {...props}
            type="text"
            {...register('subject', {
              ...required('Indiquez le sujet de votre message.'),
              maxLength: { value: 100, message: 'Le sujet ne peut pas dépasser 100 caractères.' },
            })}
          />
        )}
      </FormField>

      <FormField label="Message" error={errors.message} hint="10 caractères minimum" required full>
        {(props) => (
          <textarea
            {...props}
            rows={7}
            {...register('message', {
              ...required('Écrivez votre message.'),
              minLength: { value: 10, message: 'Le message doit contenir au moins 10 caractères.' },
            })}
          />
        )}
      </FormField>

      <div className="field--full">
        <p className="field__hint mb-3">Les champs marqués d’un astérisque sont obligatoires.</p>
        <Button type="submit">Valider le message</Button>
      </div>

      {submitted && (
        <div className="field--full contact-result">
          <Notice type="info" title="Message non transmis.">
            Il n’a pas pu être envoyé en ligne. Copiez-le pour le transmettre par un autre moyen.
          </Notice>
          <pre className="contact-result__text">{submitted}</pre>
          <Button variant="secondary" onClick={handleCopy}>
            Copier le message
          </Button>
          {copyState === 'copied' && <p role="status">Message copié dans le presse-papiers.</p>}
          {copyState === 'failed' && (
            <Notice type="error">La copie a échoué. Sélectionnez le texte ci-dessus pour le copier à la main.</Notice>
          )}
        </div>
      )}
    </form>
  )
}
