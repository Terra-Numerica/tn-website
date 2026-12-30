# Fragment HTML « événements scolaires » de tn-events — spécification d'intégration

Destinataires : les personnes ou agents chargés d'intégrer les événements scolaires dans le site
institutionnel (terra-numerica.org).

Ce fragment fonctionne comme le fragment « agenda » : **lire d'abord
[`agenda-fragment.md`](agenda-fragment.md)** pour le principe (balisage sémantique seul, classes
`tne-*` en BEM, textes déjà échappés), le CORS, la fraîcheur (cache de 5 minutes) et la
configuration de l'URL de base. Seules les différences sont décrites ici.

## 1. Point d'accès

| | |
|---|---|
| URL (production) | `https://events.terra-numerica.org/events/fragments/schools` |
| URL (avant le routage du domaine) | `https://app-176e3df1-f666-4625-bb50-7a1d8ee59411.cleverapps.io/events/fragments/schools` |
| Méthode, paramètres, authentification, réponse | identiques à l'agenda |

## 2. Contenu : règles de sélection

Les événements **réservés aux scolaires** (accueils de classes), hors événements privés :

- les créneaux privés sont exclus ;
- seuls les créneaux à venir figurent ; un créneau du jour disparaît une fois son heure de fin
  passée ;
- un événement sans créneau à venir n'apparaît pas ;
- les événements ouverts à tous n'y figurent jamais (ils sont dans l'agenda).

Contrairement à l'agenda, un enseignant choisit **un créneau précis** : chaque créneau est donc
listé sous son événement, avec ses disponibilités (en **groupes**) et son propre lien
d'inscription.

## 3. Structure

### 3.1 Arborescence

```
div.tne-schools
├── section.tne-month                      (0..n, ordre chronologique)
│   ├── h2.tne-month__title
│   └── ul.tne-month__events
│       └── li.tne-event.tne-event--{status}   (1..n) [data-status]
│           ├── h3.tne-event__title
│           ├── p.tne-event__when > time[datetime]     (résumé des dates du mois)
│           ├── p.tne-event__where
│           ├── details.tne-event__details             (optionnel)
│           │   ├── summary
│           │   ├── p.tne-event__description           (optionnel)
│           │   └── p.tne-event__see-also > a          (optionnel)
│           └── ul.tne-event__slots
│               └── li.tne-slot.tne-slot--{status}     (1..n) [data-status]
│                   ├── p.tne-slot__when > time[datetime]
│                   ├── p.tne-slot__places                      (absent si info)
│                   ├── p.tne-slot__deadline > time[datetime]   (optionnel)
│                   ├── p.tne-slot__info                        (optionnel)
│                   ├── p.tne-slot__see-also > a                (optionnel)
│                   └── p.tne-slot__registration > a.tne-slot__register   (si ouvert)
└── p.tne-schools__empty                   (seulement si aucun mois)
```

### 3.2 Statuts

`{status}` et `data-status` valent `open`, `upcoming`, `full`, `closed` ou `info`.

- **Créneau**, dans cet ordre : `info` s'il n'a pas d'inscription (créneau listé à titre
  d'information), `upcoming` tant que la date d'ouverture n'est pas atteinte ou pas connue
  (`closed` si la date limite est déjà passée), `full` quand
  tous ses groupes sont pris, `closed` quand la date limite d'inscription est passée, `open`
  sinon.
- **Événement** : le premier statut présent parmi ses créneaux du mois, dans l'ordre `open`,
  `upcoming`, `closed`, `full`, `info`.

### 3.3 Textes de `tne-slot__places`

| Statut | Texte |
|---|---|
| `open` | `3 groupes restants`, `1 groupe restant` |
| `upcoming` | `Inscriptions ouvertes ultérieurement` |
| `full` | `Complet` |
| `closed` | `Inscriptions closes` |
| `info` | pas d'élément `tne-slot__places` |

`tne-slot__deadline` (« Inscriptions jusqu'au 26 décembre ») n'est présent que pour un créneau
ouvert. Le lien `tne-slot__register` n'est présent que pour un créneau ouvert ; il s'ouvre dans un
nouvel onglet vers le formulaire d'inscription du créneau.

### 3.4 Exemple

```html
<div class="tne-schools">
  <section class="tne-month">
    <h2 class="tne-month__title">Janvier 2027</h2>
    <ul class="tne-month__events">
      <li class="tne-event tne-event--open" data-status="open">
        <h3 class="tne-event__title">Visite de Terra Numerica</h3>
        <p class="tne-event__when"><time datetime="2027-01-12">12 et 14 janv.</time></p>
        <p class="tne-event__where">Terra Numerica</p>
        <ul class="tne-event__slots">
          <li class="tne-slot tne-slot--open" data-status="open">
            <p class="tne-slot__when"><time datetime="2027-01-12">Mar. 12 janv. · 9h–12h</time></p>
            <p class="tne-slot__places">2 groupes restants</p>
            <p class="tne-slot__deadline">Inscriptions jusqu'au <time datetime="2027-01-08">8 janvier</time></p>
            <p class="tne-slot__registration"><a class="tne-slot__register" href="https://events.terra-numerica.org/events/slots/<uuid>/reg" target="_blank" rel="noopener">S'inscrire</a></p>
          </li>
          <li class="tne-slot tne-slot--full" data-status="full">
            <p class="tne-slot__when"><time datetime="2027-01-14">Jeu. 14 janv. · 9h–12h</time></p>
            <p class="tne-slot__places">Complet</p>
          </li>
        </ul>
      </li>
    </ul>
  </section>
</div>
```

## 4. Données personnelles

Aucune donnée d'inscription n'est exposée : seuls des décomptes agrégés (groupes restants)
apparaissent.
