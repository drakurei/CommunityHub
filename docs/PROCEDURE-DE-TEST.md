# Procédure de test

Ce document décrit comment vérifier CommunityHub avant de rendre le projet ou de le mettre en ligne. Il y a deux parties :

1. les **tests automatiques**, lancés par une commande ;
2. les **tests manuels**, faits dans le navigateur en suivant les étapes.

## 1. Préparer

- Installer le projet (voir le [README](../README.md)) et renseigner la clé dans `.env`.
- Lancer le site avec `npm run dev`, puis ouvrir http://localhost:5173.
- Avoir trois comptes, avec trois adresses e-mail différentes :

| Compte | Statut | Premium | Sert à tester |
| --- | --- | --- | --- |
| A | Membre | Non | les limites d'un compte gratuit |
| B | Organisateur validé | Oui | les événements et les compétences |
| C | Administrateur | Oui | l'administration |

Pour utiliser deux comptes en même temps, ouvrir le deuxième dans une fenêtre de navigation privée.

Les tests manuels utilisent la vraie API : les comptes, événements et messages créés restent dans la base. Les paiements sont simulés.

## 2. Tests automatiques

| Commande | Résultat attendu |
| --- | --- |
| `npm run test:run` | Tous les tests passent |
| `npm run lint` | Aucune erreur |
| `npm run build` | Le dossier `dist/` est créé sans erreur |

Ces tests n'appellent pas la vraie API : les réponses du serveur sont simulées. Ils sont aussi lancés par GitHub avant chaque mise en ligne. Si un test échoue, le site n'est pas mis à jour.

## 3. Tests manuels

Pour chaque ligne, noter **OK** ou **KO** dans la colonne Résultat. En cas de KO, remplir le tableau de la partie 4.

### Visiteur non connecté

| N° | Étapes | Résultat attendu | Résultat |
| --- | --- | --- | --- |
| V1 | Ouvrir l'accueil | Les prochains événements et des compétences s'affichent | |
| V2 | Ouvrir Événements, chercher un mot du titre d'un événement, sans accent et en majuscules | Seuls les événements correspondants restent | |
| V3 | Choisir une catégorie, puis un tarif | Les deux filtres se combinent | |
| V4 | Ouvrir un événement | Photo, dates, organisateur, prix et places s'affichent. Le site propose de se connecter pour s'inscrire | |
| V5 | Ouvrir directement `/dashboard` | Redirection vers la connexion | |
| V6 | Ouvrir une adresse qui n'existe pas, par exemple `/abc` | La page « Cette page n'existe pas » s'affiche | |
| V7 | Ouvrir Compétences, puis trier par prix croissant | La liste est triée du moins cher au plus cher | |

### Inscription et connexion

| N° | Étapes | Résultat attendu | Résultat |
| --- | --- | --- | --- |
| C1 | Inscription : cliquer sur Continuer sans rien remplir | Un message apparaît sous chaque champ obligatoire | |
| C2 | Saisir deux mots de passe différents | « Les deux mots de passe ne correspondent pas. » | |
| C3 | Terminer les quatre étapes | Le site demande de vérifier la boîte mail | |
| C4 | Se connecter avec un mauvais mot de passe | Un message d'erreur s'affiche, on reste sur la page | |
| C5 | Se connecter avec le bon mot de passe | Le tableau de bord s'ouvre | |
| C6 | Recharger la page | On reste connecté | |
| C7 | Se déconnecter, puis ouvrir `/profile` | Redirection vers la connexion | |

### Compte A : membre non premium

| N° | Étapes | Résultat attendu | Résultat |
| --- | --- | --- | --- |
| A1 | Mon profil : changer la ville, enregistrer, recharger la page | La nouvelle ville est conservée | |
| A2 | Mon profil : saisir un code postal de 3 chiffres | Un message d'erreur, rien n'est enregistré | |
| A3 | Ouvrir un événement à venir | L'inscription est réservée aux membres premium | |
| A4 | Ouvrir Mes compétences | Le formulaire est remplacé par l'offre premium | |
| A5 | Ouvrir `/events/create` | Le site explique qu'il faut être premium, puis validé | |
| A6 | Ouvrir `/admin` | Retour au tableau de bord | |

### Compte B : premium et organisateur

| N° | Étapes | Résultat attendu | Résultat |
| --- | --- | --- | --- |
| B1 | Avant d'être premium : ouvrir Premium et valider le paiement simulé | Le compte devient premium, le paiement apparaît dans l'historique | |
| B2 | Avant d'être validé : ouvrir `/events/create` | « Réservé aux organisateurs validés » | |
| B3 | Après validation par C (test D2), recharger la page | Le formulaire de création s'affiche | |
| B4 | Créer un événement avec une fin le même jour que le début | « La fin doit être au moins le lendemain du début. » | |
| B5 | Créer un événement correct, avec une photo proposée | La page de l'événement s'ouvre, avec sa photo | |
| B6 | Modifier le nom de cet événement | Le nouveau nom s'affiche | |
| B7 | Ouvrir l'événement d'un autre organisateur | Le bouton Modifier n'apparaît pas | |
| B8 | S'inscrire à un événement gratuit | « Vous êtes inscrit à cet événement. » et une place de moins | |
| B9 | S'inscrire à un événement payant | Le prix et la mention du paiement simulé sont affichés avant de valider | |
| B10 | Publier un commentaire sous un événement | Le commentaire apparaît avec le pseudo de B | |
| B11 | Publier une compétence | Elle apparaît dans Mes compétences et dans Compétences | |

### Contacts et messages, avec A et B

| N° | Étapes | Résultat attendu | Résultat |
| --- | --- | --- | --- |
| M1 | A ouvre Messages sans avoir de contact | Aucun destinataire possible | |
| M2 | A ouvre le profil de B et clique sur Ajouter en contact | La demande est en attente, B n'est pas encore un contact | |
| M3 | B ouvre Membres, puis Demandes reçues, et accepte | A et B apparaissent chacun dans les contacts de l'autre | |
| M4 | A écrit un message à B | Le message est dans les messages envoyés de A | |
| M5 | B ouvre Messages | Le message de A est dans les messages reçus | |

### Compte C : administrateur

| N° | Étapes | Résultat attendu | Résultat |
| --- | --- | --- | --- |
| D1 | Administration : chercher un membre non premium | Le statut Organisateur est bloqué, avec « premium requis » | |
| D2 | Passer B en Organisateur et confirmer | Le nouveau statut s'affiche dans la liste | |
| D3 | Chercher sa propre ligne | Son propre statut ne peut pas être modifié | |
| D4 | Ajouter une catégorie qui existe déjà | « Cette catégorie existe déjà. » | |

### Mobile et pannes

| N° | Étapes | Résultat attendu | Résultat |
| --- | --- | --- | --- |
| R1 | Passer en largeur 375 px (F12, mode mobile) et parcourir les pages | Rien ne dépasse en largeur, le menu s'ouvre et se ferme | |
| R2 | Page Événements ouverte : couper le réseau (F12, onglet Réseau, Hors connexion) et changer un filtre | Un message d'erreur et un bouton Réessayer, pas de fausse liste vide | |
| R3 | Connecté : bloquer l'adresse `qyklv804.webmo.me` (F12, onglet Réseau, Bloquer l'URL), recharger la page, débloquer, recharger | On est toujours connecté | |
| R4 | Accueil ouvert : couper le réseau et cliquer sur Compétences | Un message d'erreur, pas une page blanche | |

## 4. Suivi des problèmes

| N° du test | Date | Ce qui s'est passé | Corrigé le |
| --- | --- | --- | --- |
| | | | |

Une correction est terminée quand le test manuel passe et qu'un test automatique couvre le problème, si c'est possible.
