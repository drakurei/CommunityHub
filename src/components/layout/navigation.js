import {
  CalendarDays,
  CalendarPlus,
  Crown,
  LayoutDashboard,
  Lightbulb,
  Mail,
  Shield,
  UserRound,
  Users,
} from 'lucide-react'

// Liens publics de l'en-tête
export const PUBLIC_LINKS = [
  { to: '/events', label: 'Événements' },
  { to: '/skills', label: 'Compétences' },
  { to: '/contacts', label: 'Membres' },
]

// Liens de l'espace personnel (barre latérale et menu mobile)
export const WORKSPACE_LINKS = [
  { to: '/dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
  { to: '/messages', label: 'Messages', icon: Mail },
  { to: '/contacts', label: 'Contacts', icon: Users },
  { to: '/my-skills', label: 'Mes compétences', icon: Lightbulb },
  { to: '/events/create', label: 'Créer un événement', icon: CalendarPlus },
  { to: '/events', label: 'Événements', icon: CalendarDays },
  { to: '/profile', label: 'Mon profil', icon: UserRound },
  { to: '/premium', label: 'Premium', icon: Crown },
]

export const ADMIN_LINK = { to: '/admin', label: 'Administration', icon: Shield }
