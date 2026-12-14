import { motion } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1]

// Section de l'accueil présentée comme un panneau arrondi qui vient
// recouvrir le bas de la section précédente. Chaque panneau a sa teinte
// (cream, dark, rose, blush) et son contenu apparaît une fois à l'écran.
export default function HomePanel({ tone, labelledBy, className = '', children }) {
  return (
    <section className={`home-panel home-panel--${tone} ${className}`} aria-labelledby={labelledBy}>
      <motion.div
        className="page-container"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {children}
      </motion.div>
    </section>
  )
}
