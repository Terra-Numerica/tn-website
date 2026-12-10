# Fragment HTML « sessions d'un événement » de tn-events — proposition de spécification

Statut : **proposition** rédigée côté site, à valider et implémenter dans tn-events. Le site
l'utilise déjà avec une maquette hors ligne (`src/lib/events/mock.ts`).

Usage : la page « Scolaires » affiche les sessions des stages d'observation (3e, 2nde) au lieu de
dates écrites en dur. Le fragment est générique : il liste les sessions à venir d'**un**
événement désigné par son `slug`.

Les règles générales du fragment « agenda » s'appliquent à l'identique (voir
`agenda-fragment.md`) : balisage sémantique seul, classes `tne-*` en BEM, textes déjà échappés,
aucun attribut `hx-*`, cache de 5 minutes, CORS limité aux origines autorisées
(`FRAGMENTS_ALLOWED_ORIGINS`), contrat = classes et `data-status`.

## 1. Point d'accès

| | |
|---|---|
| URL | `<base tn-events>/events/fragments/sessions/<slug>` |
| Méthode | `GET` (également `HEAD` ; `OPTIONS` pour la vérification CORS) |
| Paramètre | `slug` de l'événement (`Event.slug`), dans le chemin |
| Réponse | `200`, `text/html; charset=utf-8`, fragment seul |
| Événement inconnu ou privé | `404` (le site affiche alors son message de repli) |

Slugs utilisés par le site (à confirmer) : `stage-3e`, `stage-2nde`.

## 2. Contenu

- Une **session** est une suite de jours consécutifs ayant un créneau de l'événement (un stage
  du lundi au vendredi = une session). Un jour isolé forme une session à lui seul.
- Seules les sessions à venir figurent ; une session en cours disparaît après la fin de son
  dernier créneau.
- Ordre chronologique.

## 3. Structure

```
div.tne-sessions
├── ul.tne-sessions__list                       (seulement s'il y a des sessions)
│   └── li.tne-session.tne-session--{status}    (1..n) [data-status]
│       ├── p.tne-session__when > time[datetime]
│       └── p.tne-session__registration
│           └── a.tne-session__register  OU  span.tne-session__status
└── p.tne-sessions__empty                       (seulement s'il n'y a aucune session)
```

Exemple :

```html
<div class="tne-sessions">
  <ul class="tne-sessions__list">
    <li class="tne-session tne-session--full" data-status="full">
      <p class="tne-session__when"><time datetime="2026-12-14">Du 14 au 18 déc. 2026</time></p>
      <p class="tne-session__registration"><span class="tne-session__status">Complet</span></p>
    </li>
    <li class="tne-session tne-session--open" data-status="open">
      <p class="tne-session__when"><time datetime="2027-02-15">Du 15 au 19 févr. 2027</time></p>
      <p class="tne-session__registration">
        <a class="tne-session__register" href="https://events.terra-numerica.org/events/<uuid>/slots" target="_blank" rel="noopener">S'inscrire</a>
      </p>
    </li>
  </ul>
</div>
```

Aucune session :

```html
<div class="tne-sessions">
  <p class="tne-sessions__empty">Aucune session n'est programmée actuellement.</p>
</div>
```

| Sélecteur | Contenu | Notes |
|---|---|---|
| `.tne-session__when` / `time` | Période de la session | `datetime` = premier jour (`AAAA-MM-JJ`). **Année incluse** (pas de titre de mois ici). Mêmes formats que l'agenda : `Ven. 18 déc. 2026 · 9h–16h`, `2 et 3 oct. 2026`, `Du 14 au 18 déc. 2026`. |
| `.tne-session__register` | Lien « S'inscrire » | Si `status = open`. Page des créneaux de l'événement, nouvel onglet. |
| `.tne-session__status` | « Complet » ou « Inscriptions closes » | Si `status ≠ open`. |
| `.tne-sessions__empty` | Message | Le site peut le remplacer par son propre texte (ex. « Offre et candidatures : bientôt en ligne »). |

Statut (`data-status`, modificateur `tne-session--{status}`) : mêmes valeurs et mêmes règles que
l'agenda (`open`, `closed`, `full`), calculées sur les créneaux de la session.
