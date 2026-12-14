import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Button from '../common/Button'
import Notice from '../common/Notice'
import FormField from '../forms/FormField'
import { getCategoryName } from './categoryName'
import { createCategory } from '../../services/categoryService'
import { toSerializableError } from '../../utils/apiErrors'

// Les noms sont comparés sans tenir compte de la casse ni des espaces autour.
const normalize = (name) => name.trim().toLowerCase()

export default function CategoryForm({ categories, onCreated }) {
  const [apiError, setApiError] = useState(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { name: '' } })

  const rules = {
    required: 'Indiquez le nom de la catégorie.',
    validate: {
      length: (value) => {
        const length = value.trim().length
        return (length >= 2 && length <= 50) || 'Le nom doit contenir entre 2 et 50 caractères.'
      },
      unique: (value) =>
        !categories.some((category) => normalize(getCategoryName(category)) === normalize(value)) ||
        'Cette catégorie existe déjà.',
    },
  }

  const onSubmit = async ({ name }) => {
    setApiError(null)
    try {
      const { message } = await createCategory(name.trim())
      reset()
      await onCreated(message)
    } catch (error) {
      setApiError(toSerializableError(error))
    }
  }

  return (
    <form className="admin-category-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      {apiError && <Notice type="error" error={apiError} />}
      <FormField label="Nouvelle catégorie" error={errors.name} hint="Entre 2 et 50 caractères" required>
        {(props) => <input {...props} type="text" {...register('name', rules)} />}
      </FormField>
      <Button type="submit" loading={isSubmitting}>
        Ajouter la catégorie
      </Button>
    </form>
  )
}
