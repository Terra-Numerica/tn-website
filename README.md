# Terra Numerica — site web

Refonte du site [terra-numerica.org](https://terra-numerica.org) : Next.js 16 (App Router, export statique), React, Tailwind CSS 4, Motion.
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
| Textes, agenda, partenaires, presse, FAQ… | `src/content/site.ts` |
| Rosette thématique (domaines, thématiques, ODD) | `src/content/rosette.ts` |
| Couleurs, typo, animations globales | `src/app/globals.css` |
| Page d'accueil | `src/app/page.tsx` |
| Autres pages | `src/app/<page>/page.tsx` |
| Composants (en-tête, rosace, animations…) | `src/components/` (icônes SVG : `icons.tsx`) |
| Logos (extraits de la charte, vectoriels) | `public/brand/` |

## Pages

`/` · `/project` · `/key-figures` · `/venues` · `/resources` · `/collective` · `/members` · `/lab` · `/coordination` · `/partners` · `/jobs` · `/offers` · `/schools` · `/professionals` · `/public-offer` · `/calendar` · `/media` · `/newsletter-archive` · `/press` · `/tv-reports` · `/video-library` · `/contact`

Convention : identifiants, noms de fichiers et URL en anglais ; contenus affichés en français.

## Build et déploiement (Clever Cloud, application « Static »)

```bash
npm run build   # génère le site statique dans out/
```

Le dossier `out/` contient tout le site, y compris `.htaccess` (en-têtes de sécurité, copié depuis `public/.htaccess`).
Le site n'a ni base de données, ni variable d'environnement, ni service externe : le formulaire de contact ouvre le client de messagerie du visiteur.
Le build télécharge la police Poppins (Google Fonts) : il nécessite un accès réseau.

## À compléter

- Mentions légales (directeur de la publication, éditeur).
- Descriptions courtes des thématiques de la rosace (`src/content/rosette.ts`) : propositions à valider.
- Logos des partenaires (actuellement en texte).
- Photos réelles des ateliers.
