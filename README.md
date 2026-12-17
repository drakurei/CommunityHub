# CommunityHub

Plateforme communautaire réalisée dans le cadre d'un TP React. Les membres y trouvent des événements (ateliers, soirées, sorties), s'y inscrivent, ajoutent d'autres membres à leurs contacts, échangent par message privé et consultent les compétences proposées par les membres premium.

L'application est un front-end React qui consomme l'API CommunityHub fournie pour le TP.

## Stack

- Vite et React (JSX)
- React Router DOM pour la navigation et les routes protégées
- Redux Toolkit et React Redux pour la session et les notifications
- React Hook Form pour tous les formulaires
- React Bootstrap (menu mobile, menus déroulants)
- Motion pour les animations, Lucide pour les icônes
- Vitest et Testing Library pour les tests, Oxlint pour le lint

## Installation

```bash
git clone https://github.com/drakurei/CommunityHub.git
cd CommunityHub
npm install
cp .env.example .env
```

Renseigner ensuite la clé de projet dans `.env` :

```
VITE_API_URL=https://qyklv804.webmo.me/communityhub_api
VITE_PROJECT_KEY=votre_cle_de_projet
```

La clé n'est jamais écrite dans le code source et le fichier `.env` est ignoré par Git. Tant que la clé n'est pas enregistrée côté API, toutes les requêtes répondent « Clé projet invalide » et le site l'affiche tel quel.

## Scripts

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement (http://localhost:5173) |
| `npm run build` | Build de production dans `dist/` |
| `npm run preview` | Aperçu du build |
| `npm test` | Lance les tests et les relance à chaque modification |
| `npm run test:run` | Lance les tests une seule fois |
| `npm run lint` | Lint du code |

La procédure de test complète (automatique et manuelle) est dans [docs/PROCEDURE-DE-TEST.md](docs/PROCEDURE-DE-TEST.md).

## Mise en ligne

- **GitHub Pages** : le site est publié automatiquement à chaque mise à jour de `main`, une fois les tests passés (voir `.github/workflows/deploy.yml`).
- **Vercel** : importer le dépôt, choisir le preset Vite, puis ajouter les variables `VITE_API_URL` et `VITE_PROJECT_KEY`. Le fichier `vercel.json` renvoie toutes les adresses vers l'application.

## Pages

Publiques :

- `/` accueil, `/login` connexion, `/register` inscription en quatre étapes (compte, identité, coordonnées, avatar)
- `/events` liste avec recherche et filtres combinables, `/events/:id` détail, inscription et commentaires
- `/skills` compétences des membres premium
- `/contacts` annuaire des membres et demandes de contact, `/members/:id` profil d'un membre
- `/contact` formulaire de contact général

Réservées aux membres connectés :

- `/dashboard` tableau de bord, `/profile` modification du profil
- `/messages` messagerie privée (uniquement avec les contacts acceptés)
- `/my-skills` mes compétences (création réservée aux premium)
- `/premium` passage premium et historique des paiements
- `/events/create` création (organisateurs validés et administrateurs, avec un compte premium), `/events/:id/edit` modification (organisateur de l'événement ou administrateur)
- `/admin` gestion des catégories et des statuts des membres (administrateurs)

## Organisation du code

```
src/
  app/          store Redux
  components/   composants par domaine (auth, events, contacts, layout, common…)
  features/     slices Redux et logique par domaine
  hooks/        hooks réutilisables (useFetch, useLogout…)
  pages/        une page par route
  routes/       routeur et gardes (connexion, administrateur)
  services/     appels à l'API, un fichier par ressource
  styles/       variables, styles globaux et styles par page
  utils/        stockage du jeton, formatage, règles de validation
```

Tous les appels passent par `services/api.js`, qui ajoute les en-têtes `X-Project-Key` et `X-Auth-Token`, lit l'enveloppe `{ success, message, errors, data }` et déconnecte l'utilisateur si le jeton a expiré.

## Choix et limites connues

- **Paiements** : Stripe est simulé par l'API. Aucun numéro de carte n'est demandé et aucun montant n'est réellement débité ; l'interface le dit clairement.
- **Avatars** : à l'inscription, l'utilisateur choisit parmi des avatars générés par l'API publique [DiceBear](https://www.dicebear.com/). L'URL de l'avatar choisi est enregistrée dans le champ `avatar` du compte.
- **Formulaire de contact** : l'API ne propose pas d'endpoint pour ce formulaire. La page l'indique dès l'ouverture et ne prétend jamais que le message a été envoyé ; elle propose de copier le message.
- **Messagerie** : pas de temps réel, les messages se rechargent avec le bouton « Actualiser ».
- **Format des réponses** : certains noms de champs renvoyés par l'API n'ont pas pu être vérifiés tant que la clé n'était pas active. Ils sont isolés dans de petites fonctions de normalisation des services, faciles à ajuster.
- **Statut administrateur** : il est attribué directement en base de données, l'application ne permet pas de se l'attribuer.

## Workflow Git

- `main` : version stable
- `develop` : intégration
- `feature/*` : une branche par fonctionnalité, fusionnée dans `develop` avec `--no-ff`
