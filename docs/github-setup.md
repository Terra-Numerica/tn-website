# Configuration du dépôt GitHub

Réglages à faire dans l'interface de GitHub (ils ne sont pas versionnés). Ils
mettent en place le circuit de publication : les auteurs proposent, un valideur
approuve, la publication suit automatiquement.

Prérequis : dépôt **public**. Sur l'offre gratuite de GitHub, les règles de
protection et l'approbation obligatoire par les propriétaires du code ne sont
disponibles que pour les dépôts publics.

## 1. Équipes (organisation › Teams)

| Équipe | Membres | Accès au dépôt |
|---|---|---|
| `devs` | développeurs | Maintain (ou Admin) |
| `validators` | personnes qui valident le contenu | Write |
| `authors` | auteurs de contenu | Write |

L'accès Write est nécessaire pour éditer via Sveltia CMS (création de branches
et de pull requests). Il ne permet pas de publier seul : voir la règle de `main`.

Les noms `devs` et `validators` sont utilisés dans `.github/CODEOWNERS`.

## 2. Réglages généraux (dépôt › Settings › General)

- **Pull Requests** : cocher « Allow auto-merge » (publication automatique dès
  l'approbation) et « Automatically delete head branches ».

## 3. Protection de `main` (dépôt › Settings › Rules › Rulesets › New branch ruleset)

- Nom : `main` ; statut : **Active** ; cible : « Include default branch ».
- Liste de contournement (*bypass list*) : ajouter le rôle **Repository admin**,
  en mode « Pull requests only » si proposé. GitHub ne compte jamais
  l'approbation de l'auteur d'une pull request : tant qu'une équipe n'a qu'un
  membre, ses propres PR resteraient sinon bloquées. Les autres personnes
  restent soumises à toutes les règles. À réexaminer quand les équipes
  compteront plusieurs membres.
- Règles à cocher :
  - **Restrict deletions** et **Block force pushes**.
  - **Require a pull request before merging** :
    - Required approvals : **1** ;
    - **Dismiss stale pull request approvals when new commits are pushed** ;
    - **Require review from Code Owners** ;
    - **Require approval of the most recent reviewable push**.
  - **Require status checks to pass** : ajouter le contrôle **`build`** (workflow
    `CI`, visible après sa première exécution).

Résultat : une modification de `content/` doit être approuvée par l'équipe
`validators` ; une modification ailleurs (code, `navigation.yml`, `rosette.yml`,
`CODEOWNERS` lui-même) par l'équipe `devs` ; et le build doit réussir.

## 4. Actions (dépôt › Settings › Actions › General)

- « Workflow permissions » : **Read repository contents** (valeur par défaut).

## 5. À venir

- Authentification de Sveltia CMS : OAuth App GitHub (organisation › Settings ›
  Developer settings) et Sveltia CMS Authenticator.
- Déploiement Clever Cloud à chaque mise à jour de `main`.
