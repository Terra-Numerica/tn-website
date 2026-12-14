# Notice pour les mainteneurs du contenu

Ce document rassemble les points de vigilance pour les personnes qui modifient le contenu
du site, que ce soit via l'éditeur (`/admin/`) ou directement dans les fichiers de `content/`.

## Contenus intégrés depuis un autre site

### Lien ou intégration : la différence qui compte

- Un **lien** (bouton, adresse vers une autre page) ouvre simplement l'autre site : il n'y a
  aucune contrainte, n'importe quelle adresse fonctionne.
- Une **intégration** affiche le contenu d'un autre site *à l'intérieur* d'une page du site :
  lecteur vidéo, carte, reportage télévisé. Pour des raisons de sécurité, le navigateur n'accepte
  d'afficher que les contenus provenant de sites explicitement autorisés.

Cette liste d'autorisations s'appelle la **politique de sécurité du contenu** (CSP, *Content
Security Policy*). Elle protège les visiteurs : si un contenu malveillant parvenait à se glisser
dans une page, il ne pourrait rien charger depuis un site non autorisé.

### Sites autorisés actuellement

| Site | Utilisé pour |
|---|---|
| `www.youtube-nocookie.com` (lecteur) et `i.ytimg.com` (miniatures) | Toutes les vidéos YouTube |
| `embed.francetv.fr` | Reportage France Télévisions (`content/media.yml`, `tvReports`) |
| `videos.tvmonaco.com` | Reportage TV Monaco (`content/media.yml`, `tvReports`) |
| `www.google.com` | Cartes Google intégrées (`content/media.yml`, `maps`) |

### Champs concernés

| Fichier | Champ | Contrainte |
|---|---|---|
| `content/media.yml` | `tvReports`, entrées `kind: external` (`url`) | Le site de l'adresse doit figurer dans la liste ci-dessus |
| `content/media.yml` | `maps` | Adresse d'intégration Google (`https://www.google.com/maps/...embed...`) |
| Tous les champs vidéo | identifiants YouTube | Aucune : YouTube est déjà autorisé |

Les vidéos YouTube ne posent donc jamais de problème. La vigilance porte sur les **reportages
d'autres chaînes** (Vimeo, Dailymotion, sites de chaînes de télévision, etc.) et les **cartes
d'un autre fournisseur** que Google.

### Ce qui se passe en cas d'oubli

Une adresse de reportage ou de carte venant d'un site non autorisé est **refusée à la
validation** : la vérification automatique (`build`) de la modification échoue, avec un message
du type :

```
Invalid content in content/media.yml: tvReports[3].url: expected an https address from an
allowed site (…); to embed another site, ask the technical team to allow it
(docs/content-maintenance.md)
```

La modification ne peut alors pas être publiée tant que le site n'a pas été autorisé (ou
l'adresse corrigée).

### Que faire pour ajouter un nouveau site ?

Les rédacteurs **ne peuvent pas** le faire eux-mêmes : il faut **demander à l'équipe technique**
(équipe GitHub `devs`) d'autoriser le site, *avant* ou *en même temps que* la publication du
contenu. Lors de la validation d'une modification ajoutant un contenu intégré externe, le
validateur doit vérifier ce point.

Pour l'équipe technique, l'autorisation se fait en ajoutant l'origine (par exemple
`https://player.vimeo.com`) à trois endroits :

- `src/lib/embed-origins.json` : liste utilisée par la validation du contenu ;
- la directive `frame-src` de la ligne `Content-Security-Policy` de `sws.toml` (bloc
  `[[advanced.headers]]` dont la source est `**`) : configuration utilisée en production ;
- la même directive dans `public/.htaccess` : configuration de repli si le site est servi par
  Apache.

La CI vérifie que ces trois listes sont identiques (`tools/check-csp.mjs`). Ces fichiers relèvent
de l'équipe `devs` (`.github/CODEOWNERS`) : les validateurs du contenu ne peuvent pas les
modifier seuls.

Pour une image hébergée ailleurs, c'est la directive `img-src` ; pour une requête de données
(comme l'agenda tn-events), `connect-src` (non vérifiées automatiquement, aucun champ de contenu
n'y faisant appel aujourd'hui).

Une fois la modification publiée, vérifier que le contenu s'affiche dans la page en ligne.

## La lettre Terra Numerica

Les lettres sont des PDF du dépôt (`public/newsletters/`), listés de la plus récente à la plus
ancienne dans `content/archives/letters.yml`. La première de la liste est signalée comme la
dernière parue.

Un PDF sorti d'un logiciel de mise en page peut peser des centaines de Mo (photos en pleine
résolution). Il faut le **compresser avant de l'ajouter**, avec Ghostscript :

```sh
gs -sDEVICE=pdfwrite -dCompatibilityLevel=1.4 -dPDFSETTINGS=/ebook -dNOPAUSE -dQUIET -dBATCH \
  -sOutputFile="2026-11.pdf" "original.pdf"
```

La construction du site échoue si une lettre listée est absente, ou si un fichier de
`public/newsletters/` ou de `public/documents/` dépasse 10 Mo, qu'il soit listé ou non
(`tools/check-files.mjs`). Ne pas fusionner en forçant ce contrôle.

Git garde la trace de chaque version d'un fichier : ne pas y enregistrer un original non
compressé, même pour le remplacer ensuite. Si cela arrive dans une PR, la fusionner en
*squash*, pour que l'original n'entre pas dans l'historique de `main`.

## Ce que l’éditeur ne conserve pas

L’éditeur réécrit le fichier entier à l’enregistrement : les commentaires et les lignes vides
disparaissent. Les explications sont donc ici, ou dans l’aide des champs (`public/admin/config.yml`).

## Pages de texte (`content/pages.yml`)

Dans les paragraphes et les listes, un lien s’écrit `[texte](adresse)`, l’adresse étant une page
du site (`/…`), un fichier (`/documents/…`) ou une adresse web (`https://…`).

## Articles sur Terra Numerica (`content/archives/press.yml`)

- Article retiré par son éditeur : le garder, et renseigner `unavailable` avec le message affiché
  aux visiteurs. L’adresse reste dans le fichier mais n’est plus proposée.
- Article sans `url` : la page indique que le lien n’est pas disponible.

## Documents à télécharger (`content/documents.yml`)

La liste des documents disponibles et de leur adresse. Elle n’est affichée sur aucune page : on y
recopie l’adresse (`/documents/nom-du-fichier.pdf`) à placer dans un lien, par exemple un bouton
d’une page de ressources.

La construction du site échoue si un contenu renvoie vers un fichier absent de `public/documents/`
ou de `public/newsletters/`.

## Où ranger les fichiers

| Dossier | Intitulé dans « Ressources » | Ce qu'il contient | Ce qu'il ne doit pas contenir |
|---|---|---|---|
| `public/newsletters/` | « Lettres » | Les lettres Terra Numerica, et elles seules : un PDF par parution, nommé par date (`2026-11.pdf`) | Les pièces jointes ou documents cités par une lettre |
| `public/documents/` | « Ressources globales » | Les autres documents à télécharger (livret, manuel, pièce liée à une page), nommés `année-sujet.pdf` | Les lettres |
| `public/brand/` | absent de l'éditeur | Les logos et éléments de la charte, gérés par l'équipe technique | |

« Toutes les ressources » réunit les deux premiers dossiers.

- **Les rédacteurs n'envoient pas de fichier** : le dépôt est public, un fichier choisi par erreur
  serait visible de tous dès l'enregistrement, sans moyen simple de l'effacer. Ils transmettent le
  PDF à l'équipe technique par un canal privé (courriel, par exemple).
- **Ajouter un fichier** (équipe technique) : vérifier que c'est le bon, le compresser au besoin, puis
  l'ajouter au dossier voulu par une PR. Pour une lettre ou un document, le rédacteur saisit ensuite
  son adresse dans l'éditeur ; la construction du site échoue tant que le fichier n'y est pas.
- **Ne pas utiliser la page « Ressources »** de l'éditeur pour envoyer un fichier : elle commite
  directement sur `main`, sans relecture (la protection de la branche le refuse aux rédacteurs, mais
  pas forcément à un administrateur).
- **Noms** : en minuscules, sans espaces ni accents, sinon la construction du site échoue.
- **Retirer un fichier** d'un champ ou d'une liste ne le supprime pas : il reste dans le dossier, en
  ligne. La construction du site signale, sans échouer, les fichiers de `public/documents/` qu'aucun
  contenu ne cite.
- **Ne pas renommer ni supprimer un fichier publié** : des lettres, des courriels ou d'autres sites
  peuvent y renvoyer.
- **Poids** : 10 Mo au plus par fichier, sinon la construction du site échoue (commande de compression
  ci-dessus, section « La lettre Terra Numerica »).
- **Public** : tout fichier enregistré est visible de tous et reste dans l'historique du dépôt.
