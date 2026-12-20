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
| Sheet | `GET /act/{id}` |

Without `status`, only the operational activities are listed. The aliases (activities borrowed from another collection, seen as belonging to the one read) are listed too: the request says `exclude_aliases=false` (the default of the API) on purpose, so that nobody turns it on again. `search` combines
the `keywords` of the theme (`content/rosette.yml`) in the PostgreSQL `websearch`
syntax: `cryptographie or chiffrement or "code secret"`. Words are compared by
their French stem.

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
