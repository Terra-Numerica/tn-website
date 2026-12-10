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

### Symptôme

Si un contenu intégré vient d'un site non autorisé, le site se construit et se publie
normalement, mais **le cadre du contenu reste vide** (ou affiche un message de blocage) dans la
page publiée. La console du navigateur (F12) indique une erreur mentionnant
`Content-Security-Policy` et `frame-src`.

### Que faire pour ajouter un nouveau site ?

Les rédacteurs **ne peuvent pas** le faire eux-mêmes : il faut **demander à l'équipe technique**
(équipe GitHub `devs`) d'autoriser le site, *avant* ou *en même temps que* la publication du
contenu. Lors de la validation d'une modification ajoutant un contenu intégré externe, le
validateur doit vérifier ce point.

Pour l'équipe technique, l'autorisation se fait en ajoutant le domaine (par exemple
`https://player.vimeo.com`) à la directive `frame-src` de la ligne `Content-Security-Policy`
dans deux fichiers, à garder identiques :

- `sws.toml` (bloc `[[advanced.headers]]` dont la source est `**`) : configuration utilisée en
  production ;
- `public/.htaccess` : configuration de repli si le site est servi par Apache.

Pour une image hébergée ailleurs, c'est la directive `img-src` ; pour une requête de données
(comme l'agenda tn-events), `connect-src`.

Une fois la modification publiée, vérifier que le contenu s'affiche dans la page en ligne.
