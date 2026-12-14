// Règles React Hook Form partagées entre l'inscription et le profil.
export const rules = {
  pseudo: {
    required: 'Choisissez un pseudo.',
    minLength: { value: 3, message: 'Le pseudo doit contenir au moins 3 caractères.' },
    maxLength: { value: 30, message: 'Le pseudo ne peut pas dépasser 30 caractères.' },
    pattern: {
      value: /^[a-zA-Z0-9_.-]+$/,
      message: 'Utilisez uniquement des lettres, des chiffres, des points, tirets ou underscores.',
    },
  },
  email: {
    required: 'Indiquez votre adresse e-mail.',
    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Cette adresse e-mail ne semble pas valide.' },
  },
  password: {
    required: 'Choisissez un mot de passe.',
    minLength: { value: 8, message: 'Le mot de passe doit contenir au moins 8 caractères.' },
  },
  firstname: { required: 'Indiquez votre prénom.' },
  lastname: { required: 'Indiquez votre nom.' },
  birthdate: {
    required: 'Indiquez votre date de naissance.',
    validate: (value) => new Date(value) < new Date() || 'La date de naissance doit être dans le passé.',
  },
  address: { required: 'Indiquez votre adresse.' },
  postalCode: {
    required: 'Indiquez votre code postal.',
    pattern: { value: /^\d{5}$/, message: 'Le code postal comporte 5 chiffres.' },
  },
  city: { required: 'Indiquez votre ville.' },
  phone: {
    pattern: {
      value: /^(?:\+33\s?|0)[1-9](?:[\s.-]?\d{2}){4}$/,
      message: 'Indiquez un numéro français, par exemple 06 12 34 56 78.',
    },
  },
}
