# Activity catalog: connection to the portal

The pages `/resources/activities/` (activities of a theme of the rosette) and
`/resources/activities/sheet/` (one activity) read the portal API in the browser.
What changed on the portal side, and why, is in `portal-api-changes.md`.

## Configuration

In `public/config.json`:

```json
{
  "activitiesApiUrl": "https://<portal>/api",
  "prpActAppId": "<identifier of the application profile>"
}
```

`prpActAppId` reads as *portal (PRP) activities, application identifier*: it is
the identifier (a UUID) of the portal application profile named `tn-website`
(portal administration, "Profils d'application"). It only selects
the collections the site may read (`tns`; another collection answers 403): it is
not a secret. Without both values, the rosette keeps its e-mail button.

The origin of the portal must also be added to the CSP, in `sws.toml` and
`public/.htaccess`: `connect-src` for the API, `img-src` for the illustrations
(they are served from the portal bucket, with absolute addresses).

## Requests

The identifier is sent in the `X-App-Id` header (without it, or if unknown: 401).

| Page | Request |
|---|---|
| List | `GET /act/?search=…&exclude_aliases=false&exclude_variants=true&limit=10&offset=…` |
| Search page | `GET /act/?status=operational[&status=to_be_validated][&search=…][&type=…]*[&level=…]*&exclude_aliases=false&exclude_variants=false&limit=10&offset=…` |
| Filter values | `GET /enum/types`, `GET /enum/levels` (`{code, query_arg, label}`; `query_arg` is the value to send) |
| Sheet | `GET /act/{id}` |

Without `status`, only the operational activities are listed. The aliases (activities borrowed from another collection, seen as belonging to the one read) are listed too: the request says `exclude_aliases=false` (the default of the API) on purpose, so that nobody turns it on again. The lists of the rosette leave the variants out (`exclude_variants=true`); the search page keeps them (`false`, with a "Variante" badge on the card), since a visitor must be able to find a variant by its name ("taxibot" gives "TaxiBot" and "TaxiBot en ligne"). The list only says `is_variant`: for each variant of the page shown, the site reads its sheet to get `variant_of` and writes "Variante de …" on the card (one request per variant of the page; it is skipped as soon as the list itself carries `variant_of`). `search` combines
the `keywords` of the theme (`content/rosette.yml`) in the PostgreSQL `websearch`
syntax: `cryptographie or chiffrement or "code secret"`. Words are compared by
their French stem.

### Search page (`/resources/search/`)

The criteria are in the address of the page (`?q=…&type=…&level=…&prep=1&size=…&page=…`, see
`src/lib/activities/criteria.ts`), and only a validated form changes it. `type` and `level`
are lists combined with "or"; no value means no restriction, so nothing is sent when all the
values are ticked (the activities which have no level would disappear otherwise).
`level=any` (activity for any class) is sent with every level restriction, so that such an
activity suits whatever class is asked. `prep=1` adds the status `to_be_validated`
("Inclure les activités en préparation"); the other statuses belong to the application of
the contributors. `size` (10, 20 or 50 results per page; 10 is the default and is not written) is chosen with a selector above the results, which applies at once and goes back to page 1; it is sent as `limit`. A sheet reached from the search keeps the address to go back to in `from`
(only a path under `/resources/` is accepted).

The free text goes to `search` as typed, except that the French word "ou" (outside quotation marks) becomes `or`, the operator of the portal (`toWebsearch`): "ou" is a stop word of its search and would be dropped, so "robot ou électronique" would ask for both words. **The search of the portal is sensitive to accents** (checked on 2026-12-20: "électronique" finds 1 activity, "electronique" none); to be reported to the portal team.

## Texts

`long_description` and the comments (`addit_info.comments`) are **Markdown**
(a CommonMark subset: paragraphs, lists, emphasis, code, quotations; no HTML, link
or image). `src/components/Markdown.tsx` renders them as React elements and shifts
the headings by one level (`#` becomes `<h2>`), since the page has its own `<h1>`.
`short_description` is plain text.

## Development

In the untracked `.env.local`, to work with invented activities:

```sh
NEXT_PUBLIC_ACTIVITIES_API_URL=mock
```

or with the portal (its CORS must allow the origin of the site, here `localhost`):

```sh
NEXT_PUBLIC_ACTIVITIES_API_URL=https://<portal>/api
NEXT_PUBLIC_PRP_ACT_APP_ID=<identifier>
```

Restart `npm run dev` after changing it. `&mock=error` or `&mock=empty` in the
address shows the other states.
