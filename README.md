# Portfolio de William Da Silva Guerreiro

Site statique, en français et en anglais, avec un mode nuit. Une page par URL :

| Français | Anglais | Contenu |
| --- | --- | --- |
| `/` | `/en` | Accueil |
| `/projets` | `/en/projects` | Liste des projets |
| `/projets/<nom>` | `/en/projects/<nom>` | Un projet |
| `/parcours` | `/en/experience` | Frise formation et expériences, compétences |
| `/about` | `/en/about` | Présentation, langues, centres d'intérêt |
| `/contact` | `/en/contact` | Carte postale, e-mail, LinkedIn, GitHub, CV |

## Lancer le site

Il faut Node.js 22.17 ou plus récent, à installer depuis [nodejs.org](https://nodejs.org) (version LTS).
Sur un Mac Intel, éviter `brew install node` : Homebrew n'a plus de version précompilée et compile tout, ce qui prend des heures.

```sh
npm install
npm run dev      # développement, sur http://localhost:5173
npm run check    # vérification des types
npm run build    # site final dans build/
npm run preview  # affiche le site final
```

## Modifier le contenu

| Quoi | Où |
| --- | --- |
| Textes, contacts, frise du parcours, langues | `src/lib/profile.ts` |
| Projets (la carte et la page se créent toutes seules) | `src/lib/projects.ts` |
| Images des projets | `src/lib/assets/` (captures), `src/lib/covers/` (dessins SVG animés) |
| Adresses des pages dans les deux langues | `src/lib/paths.ts` |
| Couleurs, polices et mode nuit | `src/app.css` |
| CV | `static/cv-william-da-silva-guerreiro.pdf` |
| Menu | `src/lib/components/Nav.svelte` |
| Animations | `src/lib/motion.ts` (défilement, inclinaison), `src/app.css` (entrées, changement de page) |

Le CV en ligne est le CV bleu sans le numéro de téléphone, pour ne pas le rendre public.

Chaque texte est une paire `{ fr, en }`, écrite au même endroit : TypeScript signale une traduction oubliée.

## Choix techniques

- **SvelteKit, Svelte 5 et TypeScript** : la même base que ft_transcendence.
- **adapter-static** : toutes les pages sont connues à l'avance, donc le site est un dossier de fichiers, sans serveur à gérer.
- **CSS sans framework** : quelques variables pour les couleurs, et `light-dark()` pour le mode nuit : il suit le système, ou le choix fait avec le bouton (gardé dans `localStorage`).
- **Traduction sans bibliothèque** : la langue vient de l'URL, et `src/hooks.ts` fait correspondre `/en/projects` à la page `/projets`.
- **Fontsource** : les polices (Archivo, JetBrains Mono) sont servies par le site, sans appel à Google.
- **Animations sans bibliothèque** : CSS, Web Animations, View Transitions et deux petits canvas (fond de l'accueil, traînée du curseur). Elles se coupent si le système demande moins de mouvement.

## Mettre en ligne

Sur Vercel : importer le dépôt GitHub. Les réglages sont dans `vercel.json` (dossier `build`, adresses sans `.html`). Chaque `git push` met le site à jour. Le site est prévu pour la racine d'un domaine.
