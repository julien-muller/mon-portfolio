# Portfolio — Julien Muller

Portfolio de développeur full-stack : React 19, Vite, Tailwind CSS v4, shadcn/ui (base-ui) et Magic UI, animations Motion.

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
  features/    home/ (sections de l'accueil) · project/ (blocs d'une page projet)
  components/  ui/ (shadcn + Magic UI) · common/ · layout/
  data/        contenu : site, profil, compétences, parcours, projets
  hooks/ lib/
public/projects/   captures et vidéos de démo des projets
```

Le contenu (projets, parcours, compétences) vit dans `src/data/` : aucun texte en dur dans les composants.

## Composants

Ajoutés via les registries shadcn (`components.json`) :

```bash
npx shadcn@latest add dialog tabs
npx shadcn@latest add @magicui/marquee
```
