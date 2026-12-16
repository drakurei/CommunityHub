import { useState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import FormField from '../forms/FormField'
import Button from '../common/Button'
import Notice from '../common/Notice'
import EventImagePicker from './EventImagePicker'
import { isImageUrl } from '../../services/eventImages'
import { toApiDateTime, toDateTimeLocal } from '../../utils/formatters'
import { toSerializableError } from '../../utils/apiErrors'

const EMPTY_VALUES = {
  name: '',
  event_category_id: '',
  event_type: 'presentiel',
  price_type: 'gratuit',
  price: '0',
  max_participants: '20',
  start_date: '',
  end_date: '',
  image: '',
  introduction: '',
}

// Valeurs du formulaire à partir d'un événement existant (modification).
function toFormValues(event) {
  if (!event) return EMPTY_VALUES
  return {
    name: event.name ?? '',
    event_category_id: String(event.event_category_id ?? event.category_id ?? ''),
    event_type: event.event_type ?? 'presentiel',
    price_type: event.price_type ?? 'gratuit',
    price: String(event.price ?? 0),
    max_participants: String(event.max_participants ?? ''),
    start_date: toDateTimeLocal(event.start_date),
    end_date: toDateTimeLocal(event.end_date),
    image: event.image ?? '',
    introduction: event.introduction ?? '',
  }
}

// Corps envoyé à l'API : un événement gratuit a toujours un prix de 0.
function toPayload(values) {
  const isPaid = values.price_type === 'payant'
  return {
    event_category_id: Number(values.event_category_id),
    name: values.name.trim(),
    event_type: values.event_type,
    price_type: values.price_type,
    price: isPaid ? Number(values.price) : 0,
    max_participants: Number(values.max_participants),
    start_date: toApiDateTime(values.start_date),
    end_date: toApiDateTime(values.end_date),
    image: values.image.trim(),
    introduction: values.introduction.trim(),
  }
}

function ChoiceGroup({ legend, options, register, name }) {
  return (
    <fieldset className="field">
      <legend className="field__label">{legend}</legend>
      <div className="choice-group">
        {options.map((option) => (
          <label key={option.value} className="choice">
            <input type="radio" value={option.value} {...register(name)} />
            <span className="choice__title">{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

const TYPE_OPTIONS = [
  { value: 'presentiel', label: 'Sur place' },
  { value: 'distanciel', label: 'En ligne' },
]
const PRICE_OPTIONS = [
  { value: 'gratuit', label: 'Gratuit' },
  { value: 'payant', label: 'Payant' },
]

// Formulaire commun à la création et à la modification d'un événement.
// `onSubmit(payload)` doit renvoyer une promesse : une erreur est affichée ici.
export default function EventForm({ event, categories, submitLabel, onSubmit }) {
  const [apiError, setApiError] = useState(null)
  const {
    register,
    handleSubmit,
    control,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: toFormValues(event) })

  const isPaid = useWatch({ control, name: 'price_type' }) === 'payant'
  const categoryId = useWatch({ control, name: 'event_category_id' })
  const category = categories.find(({ id }) => String(id) === String(categoryId))

  const submit = async (values) => {
    setApiError(null)
    try {
      await onSubmit(toPayload(values))
    } catch (error) {
      setApiError(toSerializableError(error))
    }
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit(submit)} noValidate>
      <FormField label="Nom de l'événement" error={errors.name} required full>
        {(props) => <input {...props} type="text" {...register('name', { required: "Indiquez le nom de l'événement." })} />}
      </FormField>

      <FormField label="Catégorie" error={errors.event_category_id} required>
        {(props) => (
          <select {...props} {...register('event_category_id', { required: 'Choisissez une catégorie.' })}>
            <option value="">Choisir</option>
            {categories.map((category) => (
              <option key={category.id} value={String(category.id)}>
                {category.name}
              </option>
            ))}
          </select>
        )}
      </FormField>

      <FormField label="Nombre de places" error={errors.max_participants} required>
        {(props) => (
          <input
            {...props}
            type="number"
            min="1"
            step="1"
            {...register('max_participants', {
              required: 'Indiquez le nombre de places.',
              validate: (value) => (Number.isInteger(Number(value)) && Number(value) >= 1) || 'Indiquez un nombre entier, au moins 1.',
            })}
          />
        )}
      </FormField>

      <ChoiceGroup legend="Lieu" name="event_type" options={TYPE_OPTIONS} register={register} />
      <ChoiceGroup legend="Tarif" name="price_type" options={PRICE_OPTIONS} register={register} />

      {isPaid && (
        <FormField label="Prix (en euros)" error={errors.price} required>
          {(props) => (
            <input
              {...props}
              type="number"
              min="0"
              step="0.01"
              {...register('price', {
                validate: (value) => Number(value) > 0 || 'Indiquez un prix supérieur à 0 pour un événement payant.',
              })}
            />
          )}
        </FormField>
      )}

      <FormField label="Début" error={errors.start_date} required>
        {(props) => <input {...props} type="datetime-local" {...register('start_date', { required: 'Indiquez la date de début.' })} />}
      </FormField>

      <FormField label="Fin" error={errors.end_date} required>
        {(props) => (
          <input
            {...props}
            type="datetime-local"
            {...register('end_date', {
              required: 'Indiquez la date de fin.',
              // La fin doit tomber un autre jour que le début (au plus tôt le lendemain).
              validate: (value) => {
                const start = getValues('start_date')
                if (!start) return true
                return value.slice(0, 10) > start.slice(0, 10) || 'La fin doit être au moins le lendemain du début.'
              },
            })}
          />
        )}
      </FormField>

      <Controller
        control={control}
        name="image"
        rules={{
          validate: (value) => !value.trim() || isImageUrl(value) || 'L’adresse doit commencer par http:// ou https://.',
        }}
        render={({ field }) => (
          <EventImagePicker
            value={field.value}
            onChange={field.onChange}
            categoryName={category?.name}
            error={errors.image}
          />
        )}
      />

      <FormField label="Présentation" error={errors.introduction} hint="Présentez l’événement en quelques lignes" required full>
        {(props) => (
          <textarea
            {...props}
            rows={5}
            {...register('introduction', {
              validate: (value) => value.trim().length >= 20 || 'Présentez l’événement en 20 caractères au moins.',
            })}
          />
        )}
      </FormField>

      {/* Près du bouton, pour être vue sans remonter en haut du formulaire */}
      {apiError && (
        <div className="field--full">
          <Notice type="error" error={apiError} />
        </div>
      )}

      <div className="field--full">
        <Button type="submit" loading={isSubmitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}
