# Terra Numerica — site web

[![CI](https://github.com/Terra-Numerica/tn-website/actions/workflows/ci.yml/badge.svg)](https://github.com/Terra-Numerica/tn-website/actions/workflows/ci.yml)

Refonte du site [terra-numerica.org](https://terra-numerica.org) : Next.js 16 (App Router, export statique), React, Motion. Styles en CSS Modules (aucune bibliothèque CSS).
Respecte la charte graphique Terra Numerica (sept. 2020) : Poppins, jaune `#F9BB12`, vert `#00A19A`, bleu `#24A1EB`, bleu marine `#1A182D` et le dégradé linéaire.

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Où modifier quoi

| Quoi | Fichier |
| --- | --- |
| Données éditoriales : coordonnées, menu, chiffres clés, partenaires, FAQ, offres d'emploi, archives presse/vidéos/lettres… (voir « Données éditoriales » ci-dessous) | `content/*.yml` |
| Textes des pages (titres, introductions, cartes) : pas encore extraits | `src/app/<page>/page.tsx` |
| Agenda et créneaux scolaires : aucune donnée dans le site, ils viennent de tn-events (voir ci-dessous) | `docs/agenda-fragment.md`, `docs/schools-fragment.md` |
| Rosette thématique (domaines, thématiques, ODD), en attendant l'API du catalogue | `content/rosette.yml` |
| Couleurs de la charte (variables `--tn-*`), reset CSS, typographie de base | `src/app/globals.css` |
| Style d'un composant ou d'une page | le fichier `*.module.css` placé à côté (ex. `Header.module.css`, `page.module.css`) |
| Effets partagés (dégradé de texte, grille…), conteneur centré | `src/styles/effects.module.css`, `src/styles/layout.module.css` |
| Page d'accueil | `src/app/page.tsx` |
| Autres pages | `src/app/<page>/page.tsx` |
| Composants (en-tête, rosace, animations…) | `src/components/` (icônes SVG : `icons.tsx`) |
| Logos (extraits de la charte, vectoriels) | `public/brand/` |

## Données éditoriales

Les données modifiables sans connaître le code sont des fichiers YAML dans `content/` (archives dans `content/archives/`). Le reste du dépôt n'en contient aucune.

- **Lecture** : les fichiers sont importés au build grâce à un loader Turbopack (`tools/yaml-loader.cjs`, déclaré dans `next.config.ts`), puis validés par `src/content/*.ts`, qui exposent les données aux pages.
- **Validation** : `src/lib/schema.ts` décrit pour chaque fichier les champs attendus (texte non vide, lien, adresse web, identifiant YouTube, couleur, valeurs autorisées…). Une erreur fait échouer le build avec le nom du fichier et le chemin du champ, par exemple `Invalid content in content/venues.yml: partnerSpaces[16].address: expected a non-empty text`. Un champ inconnu (faute de frappe) est aussi une erreur.
- **Ajouter un champ** : le déclarer dans le schéma du module `src/content/*.ts` correspondant, puis l'utiliser dans la page.
- **Clés techniques** : certains champs relient les données au code (`id` des publics de l'accueil, `id` des domaines de la rosette). Leurs valeurs autorisées sont déclarées dans `src/content/*.ts` (`audienceIds`, `domainIds`) : une valeur modifiée fait échouer le build, et le CMS les affiche en lecture seule.
- **Contenus intégrés depuis un autre site** (reportages, cartes) : le site d'origine doit être autorisé dans la CSP ; la validation refuse les autres (liste : `src/lib/embed-origins.json`, synchronisée avec la CSP et vérifiée en CI). Voir `docs/content-maintenance.md`.
- **Style YAML** : guillemets simples, celui qu'écrit le CMS, pour que ses modifications produisent des diffs minimaux. Pas de commentaires ni de lignes vides dans ces fichiers : le CMS les supprime à l’enregistrement.

### Éditeur de contenu (Sveltia CMS)

L'éditeur est servi par le site lui-même : `public/admin/index.html` (le CMS, chargé depuis unpkg, version majeure 5) et `public/admin/config.yml` (fichiers et champs modifiables, en miroir des schémas de `src/content/*.ts` : garder les deux en cohérence ; la CI refuse un champ présent dans un fichier mais absent de l’éditeur, `tools/check-editor.mjs`). Il a sa propre politique CSP (bloc `/admin/**` de `sws.toml`).

**Essai local**, sans compte ni dépôt distant : lancer `npm run dev`, ouvrir `http://localhost:3000/admin/index.html` dans Chrome ou Edge (navigateurs Chromium uniquement), cliquer sur « Work with Local Repository » et choisir la racine du projet. Les modifications sont écrites dans les fichiers de `content/` sans être commitées : les vérifier avec `git diff`.

Le circuit cible (dépôt GitHub, pull requests, validation, publication automatique) n'est pas encore en place : voir `HANDOFF.md`.

## Conventions de style

- Un fichier `X.module.css` par composant, et un `page.module.css` par page, à côté du fichier TSX.
- Noms de classes en camelCase, qui décrivent le rôle (`.card`, `.cardTitle`), pas l'apparence ; importés avec `import styles from "./X.module.css"`.
- Plusieurs classes conditionnelles : `cx(styles.card, actif && styles.cardActive)` (`src/lib/cx.ts`).
- Approche mobile d'abord : les règles de base valent pour les petits écrans, puis `@media (min-width: 40rem | 48rem | 64rem | 80rem)`.
- Les couleurs viennent des variables CSS `--tn-*` de `globals.css`, jamais en dur.

## Pages

`/` · `/project` · `/key-figures` · `/venues` · `/resources` · `/collective` · `/lab` · `/coordination` · `/partners` · `/jobs` · `/offers` · `/schools` · `/professionals` · `/public-offer` · `/calendar` · `/media` · `/newsletter-archive` · `/press` · `/tv-reports` · `/video-library` · `/contact`

Convention : identifiants, noms de fichiers et URL en anglais ; contenus affichés en français.

## Contribuer

La branche `main` est protégée : toute modification passe par une pull request, vérifiée par la CI (`build`) et approuvée selon `.github/CODEOWNERS`. Réglages du dépôt : `docs/github-setup.md`.

Avant d’ouvrir une pull request, `npm run check` lance en local les mêmes contrôles que la CI (sur les fichiers présents, sans réinstaller les dépendances).

## Build et déploiement (Clever Cloud, application « Static »)

```bash
npm run build   # génère le site statique dans out/
```

L'application Clever Cloud de type **Static** (serveur Static Web Server) est liée au dépôt GitHub : chaque mise à jour de `main` est construite et mise en ligne automatiquement. Variables d'environnement :

| Variable | Valeur | Rôle |
| --- | --- | --- |
| `CC_BUILD_COMMAND` | `npm ci && npm run build` | Construit le site |
| `CC_WEBROOT` | `/out` | Dossier servi |
| `CC_NODE_VERSION` | `24` | Version de Node du build |
| `SERVER_CONFIG_FILE` | `sws.toml` | Configuration du serveur : en-têtes de sécurité (dont une CSP propre à `/admin/`), page 404, pas de cache pour `config.json` |

Ne jamais y définir `NEXT_PUBLIC_EVENTS_BASE_URL` (réservée au développement local).

Le runtime Static de Clever Cloud vérifie que `CC_WEBROOT` existe **avant** de lancer le build. Un fichier vide `out/.gitkeep` est donc versionné (le reste de `out/` est ignoré) ; `npm run build` le recrée, car Next vide `out/` à chaque build.

Les fichiers `public/.htaccess` et `public/admin/.htaccess` reprennent les mêmes en-têtes pour un serveur Apache (type « Static with Apache »), en solution de repli : les tenir synchronisés avec `sws.toml` tant que le choix n'est pas définitif.
Le site n'a ni base de données ni variable d'environnement en production : le formulaire de contact ouvre le client de messagerie du visiteur.

### Recherche dans le site

Le champ du bandeau (`src/components/SiteSearch.tsx`, logique dans `src/lib/search.ts`) cherche dans le texte des pages. L'index est un fichier `search-index.json` écrit à la fin de `npm run build` par `tools/build-search-index.mjs` : il reprend le contenu de `<main>` de chaque page de `out/` (titre, intertitres, texte), sans serveur ni dépendance. Rien à faire quand un contenu change : l'index suit le build.

- **Pages exclues** : liste `SKIPPED` en tête du script (erreurs, éditeur, catalogue d'activités rempli dans le navigateur) ; une page de moins de 120 caractères est ignorée.
- **Ce qui n'est pas indexé** : ce qui est chargé dans le navigateur (agenda, catalogue du portail) et les fichiers PDF.
- **Développement** : `npm run dev` ne produit pas l'index. Pour essayer la recherche, lancer `npm run build` puis `node tools/build-search-index.mjs out public/search-index.json` (fichier ignoré par git) ; à refaire après un changement de contenu.

### Agenda et créneaux scolaires (tn-events)

L'agenda et les créneaux scolaires sont des fragments HTML fournis par tn-events (contrats : `docs/agenda-fragment.md`, `docs/schools-fragment.md` pour les créneaux scolaires de `/schools/` ), chargés par le navigateur et stylés dans `src/components/Agenda.module.css`. L'URL de tn-events se règle **sans recompiler le site** dans `config.json` à la racine du site déployé (copié depuis `public/config.json`) :

```json
{ "eventsBaseUrl": "https://app-176e3df1-f666-4625-bb50-7a1d8ee59411.cleverapps.io" }
```

- Valeur commitée : l'adresse Clever Cloud de tn-events, qui reste valide après l'activation du domaine `events.terra-numerica.org`. Les deux sont autorisées dans la CSP : passer de l'une à l'autre ne demande que de modifier `config.json`. `eventsBaseUrl` vide : une maquette locale (`src/lib/events/mock.ts`) produit le même balisage. Ajouter `?mock-events=error` ou `?mock-events=empty` à l'URL d'une page pour voir les états d'erreur et d'agenda vide.
- **Développement local** : ne pas modifier `config.json`, mais créer un fichier `.env.local` (non versionné) contenant `NEXT_PUBLIC_EVENTS_BASE_URL=http://localhost:8000` (tn-events local) ou `NEXT_PUBLIC_EVENTS_BASE_URL=mock` (maquette). Cette variable est prioritaire sur `config.json` et intégrée au code lors du build : ne jamais la définir sur Clever Cloud, et ne pas déployer un `out/` construit localement avec elle.
- L'origine de tn-events doit figurer dans `connect-src` (CSP de `sws.toml`, et de `public/.htaccess` pour le repli Apache), et l'origine du site doit être autorisée (CORS) côté tn-events.
### Catalogue d'activités (portail)

Les pages `/resources/activities/` et `/resources/activities/sheet/` lisent l'API du portail dans le navigateur (détail : `docs/activities-api.md`). Dans `public/config.json` : `activitiesApiUrl` (adresse de l'API) et `prpActAppId` (identifiant du profil d'application du portail : il ne sert qu'à choisir les collections lisibles, ce n'est pas un secret). Les origines du portail (API) et du stockage de ses médias (illustrations) figurent dans la CSP de `sws.toml` et de `public/.htaccess` ; l'adresse définitive `portail.terra-numerica.org` y est déjà. Sans ces deux valeurs, la rosace garde son bouton par courriel. En développement : `NEXT_PUBLIC_ACTIVITIES_API_URL` (adresse, ou `mock`) et `NEXT_PUBLIC_PRP_ACT_APP_ID` dans `.env.local`.

Le build télécharge la police Poppins (Google Fonts) : il nécessite un accès réseau.

## À compléter

- Mentions légales (directeur de la publication, éditeur).
- Descriptions courtes des thématiques de la rosace (`src/content/rosette.ts`) : propositions à valider.
- Logos des partenaires (actuellement en texte).
- Photos réelles des ateliers.
