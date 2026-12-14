import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Button from '../common/Button'
import Notice from '../common/Notice'
import FormField from '../forms/FormField'
import { toSerializableError } from '../../utils/apiErrors'
import { getDisplayName } from '../../utils/userRoles'

const MAX_LENGTH = 1000

// Formulaire d'envoi. `recipients` ne contient que des contacts acceptés ;
// `onSend(receiverId, text)` doit lever une erreur si l'API refuse l'envoi.
export default function MessageForm({ recipients, defaultReceiverId, onSend }) {
  const [apiError, setApiError] = useState(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { receiver_id: defaultReceiverId ?? '', message: '' } })

  const onSubmit = async (values) => {
    setApiError(null)
    try {
      await onSend(Number(values.receiver_id), values.message.trim())
      reset({ receiver_id: values.receiver_id, message: '' })
    } catch (error) {
      setApiError(toSerializableError(error))
    }
  }

  if (recipients.length === 0) {
    return (
      <Notice type="info" title="Aucun destinataire.">
        Vous ne pouvez écrire qu'à vos contacts acceptés. Envoyez une demande de contact depuis la page Membres, puis
        attendez qu'elle soit acceptée.
      </Notice>
    )
  }

  return (
    <form className="message-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      {apiError && <Notice type="error" error={apiError} />}
      <FormField label="Destinataire" error={errors.receiver_id} hint="Uniquement vos contacts acceptés" required>
        {(props) => (
          <select {...props} {...register('receiver_id', { required: 'Choisissez un destinataire.' })}>
            <option value="">Choisir un contact</option>
            {recipients.map((contact) => (
              <option key={contact.otherId} value={contact.otherId}>
                {getDisplayName(contact.member) || contact.otherPseudo || `Membre ${contact.otherId}`}
              </option>
            ))}
          </select>
        )}
      </FormField>
      <FormField label="Message" error={errors.message} required>
        {(props) => (
          <textarea
            {...props}
            rows={5}
            {...register('message', {
              validate: (value) => value.trim().length > 0 || 'Écrivez votre message.',
              maxLength: { value: MAX_LENGTH, message: `Le message ne peut pas dépasser ${MAX_LENGTH} caractères.` },
            })}
          />
        )}
      </FormField>
      <Button type="submit" loading={isSubmitting}>
        Envoyer
      </Button>
    </form>
  )
}
