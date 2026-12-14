import { motion } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1]

// Titre de section qui se redresse en apparaissant, une seule fois.
export default function RevealHeading({ id, className = '', children }) {
  return (
    <motion.h2
      id={id}
      className={className}
      initial={{ opacity: 0, y: 32, skewY: 4 }}
      whileInView={{ opacity: 1, y: 0, skewY: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      {children}
    </motion.h2>
  )
}
