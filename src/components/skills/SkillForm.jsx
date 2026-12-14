import { useState } from 'react'
import { useForm } from 'react-hook-form'
import FormField from '../forms/FormField'
import Button from '../common/Button'
import Notice from '../common/Notice'
import { createSkill } from '../../services/skillService'
import { toSerializableError } from '../../utils/apiErrors'

const rules = {
  title: { required: 'Indiquez le titre de la compétence.' },
  description: {
    required: 'Décrivez votre compétence.',
    minLength: { value: 20, message: 'La description doit contenir au moins 20 caractères.' },
  },
  dailyPrice: {
    required: 'Indiquez votre tarif journalier.',
    validate: (value) => Number(value) > 0 || 'Le tarif doit être supérieur à 0.',
  },
}

export default function SkillForm({ onCreated }) {
  const [apiError, setApiError] = useState(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { title: '', description: '', daily_price: '' } })

  const onSubmit = async (values) => {
    setApiError(null)
    try {
      const payload = await createSkill({
        title: values.title.trim(),
        description: values.description.trim(),
        daily_price: Number(values.daily_price),
      })
      reset()
      onCreated(payload.message)
    } catch (error) {
      setApiError(toSerializableError(error))
    }
  }

  return (
    <form className="skill-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      {apiError && <Notice type="error" error={apiError} />}

      <FormField label="Titre" error={errors.title} required>
        {(props) => <input {...props} type="text" {...register('title', rules.title)} />}
      </FormField>

      <FormField label="Description" error={errors.description} hint="20 caractères minimum" required>
        {(props) => <textarea {...props} rows={4} {...register('description', rules.description)} />}
      </FormField>

      <FormField label="Tarif journalier (en euros)" error={errors.daily_price} required>
        {(props) => (
          <input {...props} type="number" step="0.01" min="0" inputMode="decimal" {...register('daily_price', rules.dailyPrice)} />
        )}
      </FormField>

      <Button type="submit" loading={isSubmitting}>
        Publier la compétence
      </Button>
    </form>
  )
}
