# Fragment HTML « agenda » de tn-events — spécification d'intégration

Destinataires : les personnes ou agents chargés d'intégrer l'agenda dans le site institutionnel
(terra-numerica.org).

## 1. Principe

tn-events (l'application d'inscription aux événements) fournit l'agenda sous forme d'un
**fragment HTML** prêt à être inséré dans une page du site institutionnel. Ce fragment est la
seule source des données de l'agenda : le site ne contient plus aucun événement en dur.

- Le fragment ne contient **que du balisage sémantique** : pas de CSS, pas de style en ligne,
  pas de script, pas de classe d'un framework CSS.
- Toutes les classes sont préfixées par `tne-`, nommées selon la convention BEM
  (`bloc__élément--modificateur`). Le site les stylera librement.
- Les textes sont en français et déjà échappés par tn-events. Le fragment peut être inséré tel
  quel (`innerHTML`).

## 2. Point d'accès

| | |
|---|---|
| URL (production) | `https://events.terra-numerica.org/events/fragments/agenda` |
| URL (avant le routage du domaine) | `https://app-176e3df1-f666-4625-bb50-7a1d8ee59411.cleverapps.io/events/fragments/agenda` |
| Méthode | `GET` (également `HEAD` ; `OPTIONS` pour la vérification CORS) |
| Paramètres | aucun |
| Authentification | aucune ; pas de cookie, pas d'identifiants (`withCredentials` doit rester à `false`) |
| Réponse | `200`, `text/html; charset=utf-8`, fragment seul (ni `<html>`, ni `<head>`, ni `<body>`) |
| Autres méthodes | `405` |

L'URL de base de tn-events doit être **configurable** côté site : elle changera lors du routage
du domaine `events.terra-numerica.org`.

### Fraîcheur

La réponse est mise en cache **5 minutes** (`Cache-Control: max-age=300`). Un événement créé
ou un créneau devenu complet (ou dont les inscriptions viennent
d'ouvrir) peut donc apparaître avec ce délai. Inutile de rafraîchir plus
souvent.

### CORS

Le fragment est appelé depuis le navigateur, sur un autre domaine : la réponse porte
`Access-Control-Allow-Origin` **uniquement** pour les origines autorisées dans tn-events
(`https://terra-numerica.org` en production). Toute autre origine (y compris
`https://www.terra-numerica.org` ou une préproduction) doit être déclarée auprès de l'équipe
outils, sinon le navigateur bloquera la réponse.

La vérification préalable (`OPTIONS`) accepte les en-têtes envoyés par htmx :
`hx-boosted`, `hx-current-url`, `hx-history-restore-request`, `hx-prompt`, `hx-request`,
`hx-target`, `hx-trigger`, `hx-trigger-name`. Aucun autre en-tête personnalisé n'est accepté.

## 3. Contenu : règles de sélection

L'agenda liste les événements **ouverts à tous**, organisés par Terra Numerica, avec ou sans
inscription (les créneaux sans inscription, par exemple ceux de la Fête de la science, sont
listés à titre d'information) :

- les événements privés (privatisations, commandes d'entreprises) et les accueils de classes
  sont exclus ;
- seuls les créneaux à venir figurent ; un créneau du jour disparaît une fois son heure de fin
  passée ;
- un événement sans créneau à venir n'apparaît pas.

Il n'y a **pas de catégorie de public** ni de thème mensuel : pas de badge ni de filtre par
public à prévoir.

## 4. Structure

### 4.1 Arborescence

```
div.tne-agenda
├── section.tne-month                      (0..n, ordre chronologique)
│   ├── h2.tne-month__title
│   └── ul.tne-month__events
│       └── li.tne-event.tne-event--{status}   (1..n) [data-status]
│           ├── h3.tne-event__title
│           ├── p.tne-event__when > time[datetime]
│           ├── p.tne-event__where
│           ├── details.tne-event__details         (optionnel)
│           │   ├── summary
│           │   ├── p.tne-event__description       (optionnel)
│           │   └── p.tne-event__see-also > a      (optionnel)
│           └── p.tne-event__registration          (absent si status = info)
│               └── a.tne-event__register  OU  span.tne-event__status
└── p.tne-agenda__empty                    (seulement si aucun mois)
```

### 4.2 Exemple complet

```html
<div class="tne-agenda">
  <section class="tne-month">
    <h2 class="tne-month__title">Décembre 2026</h2>
    <ul class="tne-month__events">
      <li class="tne-event tne-event--open" data-status="open">
        <h3 class="tne-event__title">TN Connect</h3>
        <p class="tne-event__when"><time datetime="2026-12-18">Ven. 18 déc. · 17h45–20h</time></p>
        <p class="tne-event__where">Terra Numerica</p>
        <details class="tne-event__details">
          <summary>En savoir plus</summary>
          <p class="tne-event__description">Première ligne<br>Deuxième ligne</p>
          <p class="tne-event__see-also"><a href="https://…" target="_blank" rel="noopener">Plus d'information</a></p>
        </details>
        <p class="tne-event__registration">
          <a class="tne-event__register" href="https://events.terra-numerica.org/events/<uuid>/slots" target="_blank" rel="noopener">S'inscrire</a>
        </p>
      </li>
      <li class="tne-event tne-event--full" data-status="full">
        <h3 class="tne-event__title">Atelier robotique</h3>
        <p class="tne-event__when"><time datetime="2026-12-14">Du 14 au 18 déc.</time></p>
        <p class="tne-event__where">Terra Numerica Sophia</p>
        <p class="tne-event__registration">
          <span class="tne-event__status">Complet</span>
        </p>
      </li>
    </ul>
  </section>
</div>
```

Agenda vide :

```html
<div class="tne-agenda">
  <p class="tne-agenda__empty">Aucun événement n'est programmé actuellement.</p>
</div>
```

### 4.3 Éléments

| Sélecteur | Contenu | Notes |
|---|---|---|
| `.tne-agenda` | Racine | Toujours présente. |
| `.tne-month` | Un mois | Du mois en cours au dernier mois ayant un créneau. Un mois sans événement n'est pas produit. |
| `.tne-month__title` | « Décembre 2026 » | Mois en toutes lettres, majuscule initiale, année. |
| `.tne-month__events` | Liste des événements du mois | Triés par date de leur premier créneau dans le mois. |
| `.tne-event` | Un événement **pour ce mois** | Un événement ayant des créneaux sur plusieurs mois apparaît dans chacun de ces mois. |
| `.tne-event__title` | Intitulé | Texte brut. |
| `.tne-event__when` / `time` | Résumé des dates du mois | `datetime` = premier jour (`AAAA-MM-JJ`). Formats en 4.4. |
| `.tne-event__where` | Lieu | Texte brut. |
| `.tne-event__details` | Bloc repliable « En savoir plus » | Présent seulement si l'événement a une description ou un lien complémentaire. |
| `.tne-event__description` | Texte de présentation | Informations complémentaires du **premier créneau du mois** qui en a (par exemple le programme d'une séance d'un événement récurrent), à défaut la description de l'événement. Retours à la ligne rendus par `<br>`. Longueur variable (peut faire plusieurs phrases). |
| `.tne-event__see-also a` | Lien « Plus d'information » | URL externe, nouvel onglet. |
| `.tne-event__registration` | Zone d'inscription | **Absente** si `status = info`. Sinon, contient soit le lien, soit le statut. |
| `.tne-event__register` | Lien « S'inscrire » | Présent seulement si `status = open`. URL absolue vers la page des créneaux de l'événement dans tn-events (choix du créneau, places restantes, formulaire). Nouvel onglet. |
| `.tne-event__status` | « Inscriptions ouvertes ultérieurement », « Complet » ou « Inscriptions closes » | Présent seulement si `status` vaut `upcoming`, `full` ou `closed`. |
| `.tne-agenda__empty` | Message d'agenda vide | Seulement s'il n'y a aucun mois. |

### 4.4 Format des dates (`.tne-event__when`)

Le résumé porte sur les créneaux de l'événement **dans le mois de la section** :

| Cas | Exemple |
|---|---|
| Un seul jour | `Sam. 5 sept. · 14h–18h` |
| Un seul jour, plusieurs créneaux | `Sam. 5 sept. · 10h–12h, 14h–16h` |
| Horaire avec minutes | `Ven. 4 déc. · 18h30–20h` |
| Deux jours | `2 et 3 oct.` |
| Trois jours consécutifs ou plus | `Du 14 au 18 déc.` |
| Jours non consécutifs | `2, 9 et 16 oct.` |

Les horaires ne figurent que pour un événement d'un seul jour ; ils sont visibles sur la page
d'inscription dans les autres cas. Séparateurs : `·` (point médian) et `–` (tiret demi-cadratin).

### 4.5 Statut (`data-status` et modificateur `tne-event--{status}`)

Calculé sur les créneaux du mois. Un créneau avec inscription a une date limite et une date
d'ouverture, qui peut ne pas être encore connue (statut `upcoming`). Les deux jours sont
inclus. Un créneau sans inscription a le statut `info`.
La première ligne du tableau qui s'applique donne le statut :

| Valeur | Signification | Zone d'inscription |
|---|---|---|
| `open` | Au moins un créneau a des places et des inscriptions ouvertes | lien `S'inscrire` |
| `upcoming` | Aucun créneau ouvert, et au moins un ouvrira ses inscriptions plus tard | `Inscriptions ouvertes ultérieurement` |
| `closed` | Sinon, au moins un créneau n'est pas complet mais a dépassé sa date limite d'inscription | `Inscriptions closes` |
| `full` | Sinon, au moins un créneau est complet | `Complet` |
| `info` | Aucun créneau du mois n'a d'inscription | aucune (ni lien ni texte) |

Le nombre de places restantes n'est pas fourni dans le fragment (il est affiché sur la page
d'inscription).

## 5. Stabilité du contrat

- Les **classes `tne-*`, l'attribut `data-status` et ses valeurs** constituent le contrat : ils ne
  changeront pas sans concertation. S'appuyer sur eux pour le style et les scripts.
- Les **textes** (libellés, formats de date) et l'indentation peuvent évoluer : ne pas les
  analyser.
- Des éléments ou classes pourront être **ajoutés** ; le style du site doit les tolérer.
- Le fragment ne contient aucune donnée personnelle et aucun attribut `hx-*`.

## 6. Intégration avec htmx

```html
<div id="agenda"
     hx-get="https://events.terra-numerica.org/events/fragments/agenda"
     hx-trigger="load"
     hx-swap="innerHTML">
  <p>Chargement de l'agenda…</p>
</div>
```

Points obligatoires :

- **htmx 2.x** bloque par défaut les requêtes vers un autre domaine : définir
  `htmx.config.selfRequestsOnly = false` (ou `<meta name="htmx-config"
  content='{"selfRequestsOnly": false}'>`).
- Si le site a une **politique CSP**, ajouter le domaine de tn-events à `connect-src`.
- Prévoir un **message de repli** en cas d'erreur (événement `htmx:responseError` /
  `htmx:sendError`), par exemple un lien vers `https://events.terra-numerica.org/events/`.

Sans htmx, un simple `fetch` fonctionne aussi (sans en-tête personnalisé, donc sans
vérification préalable) :

```js
const res = await fetch(`${TN_EVENTS_URL}/events/fragments/agenda`);
if (res.ok) container.innerHTML = await res.text();
```

Le fragment est chargé côté navigateur : son contenu n'est pas présent dans le HTML statique de
la page (à prendre en compte pour le référencement).

## 7. Correspondance avec la maquette actuelle

| Maquette | Fragment |
|---|---|
| Titre de mois | `.tne-month__title` |
| Thème mensuel | **Supprimé** (non géré) |
| Badges / filtre de public (Grand public, Scolaires, Pros, Tous) | **Supprimés** : tous les événements listés sont ouverts à tous |
| Titre de l'événement | `.tne-event__title` |
| Ligne date · lieu | `.tne-event__when` et `.tne-event__where` (deux éléments distincts) |
| Description courte | `.tne-event__description`, dans le `<details>` |
| « (complet) » dans le titre | `data-status="full"` et `.tne-event__status` |
| Numérotation par mois | Liste `ul` : numéroter en CSS si souhaité |
| Événements en dur | **Supprimés** : tout vient du fragment |
