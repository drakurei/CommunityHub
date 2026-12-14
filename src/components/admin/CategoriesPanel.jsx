import { useDispatch } from 'react-redux'
import { Tag } from 'lucide-react'
import EmptyState from '../common/EmptyState'
import Notice from '../common/Notice'
import PageLoader from '../common/PageLoader'
import CategoryForm from './CategoryForm'
import { getCategoryName } from './categoryName'
import useFetch from '../../hooks/useFetch'
import { notify } from '../../features/notifications/notificationsSlice'
import { getCategories } from '../../services/categoryService'

export default function CategoriesPanel() {
  const dispatch = useDispatch()
  const { data, error, loading, reload } = useFetch(getCategories)
  const categories = data ?? []

  // La liste est rechargée depuis l'API : rien n'est ajouté localement
  const handleCreated = async (message) => {
    dispatch(notify({ type: 'success', message: message || 'Catégorie ajoutée.' }))
    await reload()
  }

  return (
    <section className="admin-split" aria-labelledby="categories-title">
      <div>
        <h2 id="categories-title" className="admin-section-title">
          Catégories
        </h2>
        {error && <Notice type="error" error={error} />}
        {loading && !data && <PageLoader label="Chargement des catégories" />}
        {!loading && !error && categories.length === 0 && (
          <EmptyState icon={Tag} title="Aucune catégorie">
            Ajoutez la première avec le formulaire.
          </EmptyState>
        )}
        {categories.length > 0 && (
          <ul className="admin-list">
            {categories.map((category, index) => (
              <li key={category.id ?? getCategoryName(category)}>
                <span className="admin-list__number">{String(index + 1).padStart(2, '0')}</span>
                {getCategoryName(category)}
              </li>
            ))}
          </ul>
        )}
      </div>
      <CategoryForm categories={categories} onCreated={handleCreated} />
    </section>
  )
}
