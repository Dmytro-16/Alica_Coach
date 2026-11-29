# Site vitrine — Alicia Semenchuk Coach

Site web professionnel pour **Alicia Semenchuk** (coaching de vie, coaching sportif, yoga). Application single-page construite avec **React** et **Vite**, navigation via **React Router**.

Dépôt GitHub : [siteWeb_Alicia_Coach](https://github.com/Dmytro-16/siteWeb_Alicia_Coach)

## Stack technique

| Outil | Rôle |
|--------|------|
| [Vite 8](https://vite.dev/) | Build et serveur de développement |
| [React 19](https://react.dev/) | Interface utilisateur |
| [React Router 7](https://reactrouter.com/) | Routes et liens internes |
| [i18next](https://www.i18next.com/) + [react-i18next](https://react.i18next.com/) | Traductions FR / EN / RU |
| [Express](https://expressjs.com/) | API locale (`server/dev-api.mjs`) et fonctions serverless (`api/`) |
| [MongoDB Atlas](https://www.mongodb.com/atlas) | Contact, témoignages |
| [Stripe Checkout](https://stripe.com/docs/payments/checkout) | Paiement en ligne (après RDV) |
| [Resend](https://resend.com/) | Notification e-mail des messages contact |
| ESLint | Qualité du code (`npm run lint`) |

## Prérequis

- **Node.js** 20+ (recommandé)
- **npm** (fourni avec Node)

## Installation

```bash
cd alicia_coach
npm install
```

> Sur certaines configurations Windows, `npm install` peut échouer avec une erreur SSL (`UNABLE_TO_VERIFY_LEAF_SIGNATURE`). En dernier recours : `npm config set strict-ssl false`, relancer l’install, puis `npm config delete strict-ssl` pour rétablir la vérification.

## Variables d’environnement

1. Copier `.env.example` vers `.env` à la racine du projet.
2. Renseigner les variables selon leur rôle (voir `.env.example` pour la liste commentée).

| Préfixe | Où | Exemples |
|---------|-----|----------|
| `VITE_` | Front (navigateur) | `VITE_CALENDLY_URL` |
| `SITE_` | Front (preview) | `SITE_PASSWORD` |
| Sans préfixe | Serveur uniquement | `MONGODB_URI`, `STRIPE_*`, `RESEND_*`, `CONTACT_NOTIFY_*`, `SITE_URL` |

Le fichier `.env` est **local** et ne doit **pas** être commité (voir `.gitignore`).

## Scripts npm

| Commande | Action |
|----------|--------|
| `npm run dev` | Front Vite (souvent `http://localhost:5173`) — proxy `/api` → port **3001** |
| `npm run dev:api` | API Express locale (`CONTACT_API_PORT`, défaut **3001**) — **à lancer en parallèle** pour contact, témoignages, Stripe |
| `npm run build` | Build de production dans `dist/` |
| `npm run preview` | Prévisualisation du build local |
| `npm run lint` | Analyse ESLint |

## Structure du projet

```
alicia_coach/
├── api/                  # Handlers Vercel (prod) : contact, checkout, témoignages…
├── server/
│   ├── dev-api.mjs       # API Express en local
│   └── services/         # Logique métier (contact, stripe, témoignages, email…)
├── index.html
├── public/
├── data/                 # Données front (ex. serviceImages, approachVideos)
├── src/
│   ├── locales/          # fr.json, en.json, ru.json
│   ├── cookies/          # Consentement cookies
│   └── styles/
├── components/
├── pages/
└── vercel.json           # Rewrites SPA
```

## Internationalisation (i18n)

- Langues : **fr** (défaut), **en**, **ru**.
- Choix de langue : sélecteur dans la **navbar**, persistance `localStorage` (`alicia_coach_lang`).
- Témoignages affichés : **`GET /api/testimonials`** (MongoDB, `published: true`). Collecte : **`/temoignages/submit`**.

## Parcours paiement

1. **Tarifs** → **RDV** (Calendly) → redirection **`/paiement?from=rdv`**
2. Stripe Checkout → retour **`/paiement?checkout=success|cancel&from=rdv`**
3. **`/paiement` sans RDV** : redirection vers **`/rdv`** (pas de lien dans le footer)
4. **`POST /api/checkout`** refuse la session sans **`fromRdv`**

## Pages et routes

| Route | Page |
|-------|------|
| `/` | Accueil |
| `/a-propos` | À propos |
| `/accomplishments` | Accompagnements |
| `/mon-parcours` | Mon parcours |
| `/tarifs` | Tarifs |
| `/temoignages` | Témoignages |
| `/temoignages/submit` | Déposer un témoignage |
| `/contact` | Contact |
| `/rdv` | Prise de rendez-vous (Calendly) |
| `/paiement` | Paiement (**après RDV** ou retour Stripe) |
| `/mentions-legales`, `/politique-de-confidentialite`, `/cgv`, `/cgu`, `/politique-cookies`, `/mediation`, `/faq` | Pages légales / FAQ |
| `*` | Page 404 |

## Déploiement (Vercel)

Après `npm run build`, le projet est prévu pour **Vercel** (`api/` + `vercel.json`). Configurer sur Vercel les variables serveur : `MONGODB_*`, `STRIPE_*`, `RESEND_*`, `CONTACT_NOTIFY_*`, `SITE_URL`, etc.

## Licence

Projet **privé** (`"private": true` dans `package.json`). Tous droits réservés — Alicia Semenchuk / équipe projet.