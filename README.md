# Terra Numerica — site web

Refonte du site [terra-numerica.org](https://terra-numerica.org) : Next.js 16 (App Router), Tailwind CSS 4, Motion.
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
| Rosace thématique (domaines, thématiques, ODD) | `src/content/rosace.ts` |
| Couleurs, typo, animations globales | `src/app/globals.css` |
| Page d'accueil | `src/app/page.tsx` |
| Autres pages | `src/app/<page>/page.tsx` |
| Composants (en-tête, rosace, animations…) | `src/components/` |
| Logos (extraits de la charte, vectoriels) | `public/brand/` |

## Pages

`/` · `/ateliers` · `/scolaires` · `/grand-public` · `/entreprises` · `/formations` · `/agenda` · `/ressources` · `/lieux` · `/a-propos` · `/soutenir` · `/rejoindre` · `/medias` · `/contact`

## Déploiement Vercel

Importer le dépôt GitHub sur [vercel.com/new](https://vercel.com/new) : Next.js est détecté automatiquement, aucune variable d'environnement n'est nécessaire. Toutes les pages sont statiques.

## À compléter

- Mentions légales (directeur de la publication, éditeur).
- Descriptions courtes des thématiques de la rosace (`src/content/rosace.ts`) : propositions à valider.
- Logos des partenaires (actuellement en texte).
- Photos réelles des ateliers.

## Portail de réservation, comptes et administration

Pages : `/reserver` (public), `/inscription`, `/connexion`, `/compte`, `/admin` (administrateurs avec double authentification), `/confidentialite`.
Code serveur : `src/server/` (sécurité, accès aux données), `src/actions/` (Server Actions), schéma SQL : `db/migrations/`.

### Mise en service (sur le compte Vercel qui héberge le projet)

1. **Base de données** : créer une base Postgres (Neon via la Marketplace Vercel, Supabase…) et récupérer son URL. Le certificat TLS est vérifié (voir `.env.example`).
2. **Variables d'environnement** (Production ; Preview avec une autre base et d'autres clés) : voir `.env.example` : `DATABASE_URL`, `APP_URL`, `APP_ENCRYPTION_KEY`, `RESEND_API_KEY`, `EMAIL_FROM`, `CRON_SECRET`, `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY`.
   Les clés aléatoires se génèrent avec `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`.
   Ne jamais réutiliser les mêmes valeurs entre Preview et Production.
3. **E-mails** : créer un compte Resend, vérifier le domaine d'expédition (enregistrements DNS SPF/DKIM), créer une clé API limitée à l'envoi.
4. **Schéma** : `DATABASE_URL=... npm run db:migrate` (idempotent : ne rejoue pas une migration déjà appliquée).
5. **Premier administrateur** : la personne crée son compte sur le site et confirme son e-mail, puis
   `DATABASE_URL=... npm run admin:grant -- personne@exemple.fr`. Le script affiche un **code d'enrôlement** (24 h, usage unique) à lui transmettre
   par téléphone ou en main propre, jamais par e-mail : il lui sera demandé pour configurer sa double authentification.
   Retirer les droits : `npm run admin:grant -- personne@exemple.fr --revoke`. Téléphone perdu : `npm run admin:reset-mfa -- personne@exemple.fr` (nouveau code d'enrôlement).
6. **Purge RGPD** : la tâche planifiée de `vercel.json` appelle `/api/cron/purge` chaque nuit (Vercel envoie `CRON_SECRET`).
7. **Avant ouverture au public** : faire compléter et valider par Terra Numerica (responsable de traitement) les mentions entre crochets de `/confidentialite` et les mentions légales de `/contact`.

### Tester en local

```bash
# Postgres local, puis :
export DATABASE_URL=postgres://postgres@127.0.0.1:5432/tn APP_URL=http://localhost:3000 \
       APP_ENCRYPTION_KEY=$(node -e "console.log(require('crypto').randomBytes(32).toString('base64'))")
npm run db:migrate && npm run dev
```

Sans `RESEND_API_KEY`, en développement, les e-mails (liens de vérification, de réinitialisation) s'affichent dans le terminal.
