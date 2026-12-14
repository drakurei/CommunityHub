import { Check } from 'lucide-react'

// Mise en page des écrans de connexion et d'inscription :
// une photo de la communauté à gauche, le formulaire à droite.
export default function AuthLayout({ title, intro, asideTitle, asideItems, image, children }) {
  return (
    <div className="auth-page page-container">
      <aside className="auth-aside">
        <img className="auth-aside__photo" src={image} alt="" />
        <div className="auth-aside__content">
          <p className="auth-aside__title">{asideTitle}</p>
          <ul className="auth-aside__list">
            {asideItems.map((item) => (
              <li key={item}>
                <Check size={16} strokeWidth={2.25} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <section className="auth-panel">
        <h1 className="auth-panel__title">{title}</h1>
        {intro && <p className="auth-panel__intro">{intro}</p>}
        {children}
      </section>
    </div>
  )
}
