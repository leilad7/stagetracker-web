# StageTracker

Application web pour suivre mes candidatures de stage. Pour chaque entreprise, je note où j'en suis (à contacter, envoyée, entretien, refus, accepté) et quand je dois relancer.

C'est un projet personnel. Je l'ai commencé pendant ma recherche de stage en BUT Informatique, pour ne plus perdre le fil de mes candidatures, mais aussi pour apprendre JavaScript, Node.js, Next.js et MongoDB, que je n'avais jamais utilisés avant.

## Ce que fait l'application

- afficher mes candidatures dans un tableau
- ajouter une candidature avec un formulaire (entreprise, statut, date d'envoi)
- changer le statut d'une candidature directement dans le tableau
- supprimer une candidature
- calculer une date de relance, 7 jours après la date d'envoi
- repérer les candidatures à relancer (statut « envoyée » et date de relance atteinte ou dépassée) et afficher leur nombre
- une page de statistiques avec le nombre de candidatures par statut

## Technologies

- Next.js (App Router) et React, en JavaScript
- Node.js
- MongoDB Atlas, avec le pilote officiel `mongodb`
- ESLint

## Organisation du code

```
app/
  page.js                    page d'accueil (liste et formulaire)
  CandidatureLigne.js        une ligne du tableau
  FormulaireCandidature.js   formulaire d'ajout
  StatutSelect.js            menu pour changer le statut
  BoutonSupprimer.js         bouton de suppression
  statistique/               page de statistiques
  api/candidatures/          routes de l'API
lib/
  mongodb.js                 connexion à la base
  candidatures.js            lecture des candidatures
  relance.js                 règle « à relancer »
  statuts.js                 liste des statuts
  dates.js                   calcul de la date de relance
scripts/
  seed.mjs                   remplit la base avec des données de départ
```

Les pages lisent la base côté serveur grâce aux fonctions de `lib/`. Les composants qui réagissent aux clics (formulaire, menu de statut, bouton de suppression) envoient des requêtes à l'API, puis la page se met à jour.

## L'API REST

| Méthode |         Route        |        Rôle           |     Réponses     |
| GET     | `/api/candidatures` | liste des candidatures |        200       |
| POST | `/api/candidatures`    |  créer une candidature |     201, 400     |
| PATCH | `/api/candidatures/:id` | changer le statut    |  200, 400, 404   |
| DELETE | `/api/candidatures/:id` | supprimer candidature | 200, 400, 404  |

Les statuts possibles sont `a_contacter`, `envoyee`, `entretien`, `refus` et `accepte`.

Exemple de corps pour `POST` (seul `entreprise` est obligatoire, le statut vaut `a_contacter` par défaut) :

```json
{ "entreprise": "Thales", "statut": "envoyee", "dateEnvoi": "2026-12-10" }
```

Exemple de corps pour `PATCH` :

```json
{ "statut": "entretien" }
```

En cas d'erreur, l'API répond avec un message :

```json
{ "erreur": "le champ entreprise est obligatoire" }
```

Pour tester l'ajout sous PowerShell :

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/candidatures -ContentType "application/json" -Body '{"entreprise":"Thales","statut":"envoyee","dateEnvoi":"2026-12-10"}'
```

## Installation

Il faut Node.js (version LTS) et un compte MongoDB Atlas (l'offre gratuite suffit).

1. Cloner le dépôt et installer les dépendances :

```bash
git clone https://github.com/leilad7/stagetracker-web.git
cd stagetracker-web
npm install
```

2. Sur MongoDB Atlas, créer un cluster gratuit, un utilisateur de base de données, autoriser son adresse IP dans « Network Access » et récupérer la chaîne de connexion.

3. Créer un fichier `.env.local` à la racine du projet :

```
MONGODB_URI=mongodb+srv://utilisateur:motdepasse@cluster...
```

Ce fichier est ignoré par Git, il ne faut jamais le publier.

4. Lancer le serveur de développement :

```bash
npm run dev
```

L'application est alors disponible sur http://localhost:3000.

Facultatif : pour remplir la base avec quelques candidatures de départ, lancer

```bash
node --env-file=.env.local scripts/seed.mjs
```

Attention, ce script supprime d'abord toutes les candidatures existantes.

## Choix que j'ai faits

- **MongoDB** plutôt qu'une base SQL : les documents ressemblent aux objets JavaScript que je manipulais déjà, et je voulais découvrir le NoSQL.
- **« À relancer » n'est pas un statut enregistré.** C'est calculé à l'affichage à partir de la date, sinon il aurait fallu mettre la base à jour tous les jours.
- **Dates en texte `AAAA-MM-JJ`** : elles se comparent directement, sans conversion.
- **Logique séparée des pages**, dans `lib/`, pour pouvoir la réutiliser.
- **`lib/statuts.js` à part** : un composant qui s'exécute dans le navigateur ne doit pas importer le fichier qui se connecte à la base.

## D'où vient le projet

Avant cette version, j'ai écrit un prototype en Node.js, sans framework : un module avec la logique des candidatures, une sauvegarde dans un fichier JSON et un petit serveur HTTP avec quelques routes. Il m'a servi à comprendre HTTP et les routes avant de passer à Next.js et MongoDB.

## À venir

- **API tierce** : proposer l'autocomplétion du nom d'entreprise avec l'API publique « Recherche d'entreprises » de data.gouv.fr, appelée avec `fetch`, en gérant le cas où l'API est injoignable. Elle n'est pas encore intégrée à cette version.

## Auteure

Leïla Djellali, BUT Informatique, IUT d'Orsay (Université Paris-Saclay).