# terminaltn.github.io

QG officiel de **TerminalTN** ([terminaltn.github.io](https://terminaltn.github.io)), construit avec **Astro** (bilingue FR/EN, thème sombre par défaut avec bascule clair/sombre) et déployé automatiquement sur **GitHub Pages** via **GitHub Actions**.

## Structure

- `src/pages/` : routes FR (`/`, `/projects/<slug>/`) et EN (`/en/`, `/en/projects/<slug>/`)
- `src/components/` : en-tête, pied de page, panneau terminal, cartes projets, blocs de code copiables
- `src/data/` : liens officiels (`site.ts`), traductions FR/EN (`i18n.ts`), fiches projets (`projects.ts`)
- `src/styles/global.css` : système de design (sombre/clair harmonisé avec RadarTN)
- `.github/workflows/deploy.yml` : build Astro + déploiement automatique GitHub Pages à chaque push sur `main`

## Commandes locales

```bash
npm install      # installer les dépendances
npm run dev      # serveur de développement local
npm run check    # vérification TypeScript / Astro
npm run build    # build statique dans dist/
npm run preview  # prévisualiser le build localement
```
