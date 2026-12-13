# Activity catalog: connection to the portal

The pages `/resources/activities/` (activities of a theme of the rosette) and
`/resources/activities/sheet/` (one activity) read the portal API in the browser.

## Configuration

In `public/config.json`:

```json
{
  "activitiesApiUrl": "https://<portal>/api",
  "activitiesApiKey": "<key of the application profile>"
}
```

The key only selects the collections the site may read (the API is read-only):
it is not a secret. Without both values, the rosette keeps its e-mail button.

The origin of the portal must also be added to the CSP, in `sws.toml` and
`public/.htaccess`: `connect-src` for the API, `img-src` for the illustrations.

## Requests

| Page | Request |
|---|---|
| List | `GET /act/?search=…&no_alias=true&limit=10&offset=…` |
| Sheet | `GET /act/{uuid}?rich_text=html` |

`search` combines the `keywords` of the theme (`content/rosette.yml`):
`cryptographie or chiffrement or "code secret"`.

## Expected from the portal

1. CORS: allow the `X-API-Key` header and the origin of the site.
2. `search`: PostgreSQL `websearch` syntax (the default one requires every word).
3. Operational activities only when no `status` is given.
4. `rich_text=html`: long texts and comments rendered as sanitized HTML, which
   the site inserts as is.

## Development

In the untracked `.env.local`, to work with invented activities:

```sh
NEXT_PUBLIC_ACTIVITIES_API_URL=mock
```

or with a local portal (which needs point 1 above):

```sh
NEXT_PUBLIC_ACTIVITIES_API_URL=http://127.0.0.1:8001/api
NEXT_PUBLIC_ACTIVITIES_API_KEY=<test key>
```

Restart `npm run dev` after changing it. `&mock=error` or `&mock=empty` in the
address shows the other states.
