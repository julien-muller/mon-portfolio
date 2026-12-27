# Portfolio — Julien Muller

Portfolio de développeur full-stack : React 19, Vite, Tailwind CSS v4, shadcn/ui (base-ui), Magic UI et Animate UI, animations Motion.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de production dans dist/
npm run lint     # oxlint
```

## Architecture

```
src/
  app/         App, gestion du scroll entre routes
  pages/       Home, ProjectPage (assemblent des blocs)
  features/    home/ (sections de l'accueil) · project/ (blocs communs des pages projet)
               goelan/ metrics/ nuit-info/ game/ kidslab/ (blocs propres à un projet) · report/
  components/  ui/ (shadcn + Magic UI) · animate-ui/ · common/ · layout/
  data/        contenu : site, profil, alternance, équipe, parcours, projets, rapports
  hooks/ lib/
public/projects/   captures et vidéos de démo des projets
```

Le contenu (projets, parcours, compétences) vit dans `src/data/` : aucun texte en dur dans les composants.

## À compléter

- `src/data/site.js` : `linkedin`, `cv` et `photo`. Tant qu'ils valent `null`, le site ne les affiche pas.
- `VITE_CONTACT_ENDPOINT` (voir `.env.example`) : service qui reçoit les messages du formulaire.

## Composants

Ajoutés via les registries shadcn (`components.json`) :

```bash
npx shadcn@latest add dialog tabs
npx shadcn@latest add @magicui/marquee
```
