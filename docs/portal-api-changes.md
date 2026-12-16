# Portal API: what changed, what the site has to follow

Written on 2026-12-16 from the portal side (`prp-activities`), to be read by the session which connects this site to
the portal. It complements `activities-api.md`, which describes the expected behaviour and is partly out of date.
Everything below was checked against the production portal on that date.

## Where the portal is

- Application: `https://app-e2470817-f5fc-44d0-a17a-cd732b89f944.cleverapps.io` (API under `/api`).
- The definitive address will be `https://portail.terra-numerica.org`, declared at the host but **not switched yet**
  (DNS). Use the first one until the switch, then change `activitiesApiUrl` in `public/config.json` and the CSP.
- Content: 482 activities, of which 239 operational (76 in the TNS collection, the one the site reads).

## Breaking changes (the site has to follow)

1. **Header `X-API-Key` is gone, use `X-App-Id`.** The API keys (hashed) were replaced by *application profiles*. The
   value is the identifier (a UUID) of the profile named `tn-website`. It is not a secret: it only selects the
   collections the site may read (`tns` only; another collection answers 403). The identifier is read in the portal
   administration, under "Profils d'application": it is deliberately not written here.
   - `src/lib/activities/client.ts`: `headers: { "X-API-Key": key }` becomes `headers: { "X-App-Id": id }`.
   - Naming: `activitiesApiKey` (`public/config.json`), `NEXT_PUBLIC_ACTIVITIES_API_KEY`, and the "key" wording in the
     comments and in `activities-api.md` should become an application identifier. A rename is suggested, not required.
   - Without the header, or with an unknown identifier: 401. CORS allows `x-app-id` (not `x-api-key` any more).
2. **Query parameter `no_alias` is renamed `exclude_aliases`** (`client.ts`, the `search` request). The old name is
   silently ignored, which would list the aliases again.
3. **Variants are included by default.** `exclude_variants=true` removes them.
4. **Without `status`, only operational activities** are listed and counted (before, all statuses).
   `GET /act/count` takes the same options as the list (`collection`, `exclude_aliases`, `exclude_variants`, but not
   `search`) and gives the same total. For a search, use `total_count` of the list.

## What the portal answers today

- List `GET /act/`: `{ activities, total_count, offset, limit }`. An item has `id` (not `uuid`), `name`,
  `short_description`, `collection`, `type`, `status`, `levels`, `is_alias`, `is_variant`.
- Sheet `GET /act/{id}`: the item fields plus `long_description`, `illustrations`, `attachments`, `see_also_links`,
  `sequence`, `activities`, `variant_of`, `provider`, `related_subjects`, `addit_info` (comments are in `addit_info`
  for workshops, demonstrators and mobile exhibitions). Illustrations have `url`, `legend`, `is_default`; attachments
  `url`, `title`, `restricted`. The same lists exist on `/act/{id}/illustrations`, `/attachments` and `/links`.
- Media addresses are absolute (the portal bucket). Add that origin to `img-src` (and to `connect-src` for the API).
- Long texts are **Markdown**: see "Markdown returned by the API" below.

## `activities-api.md`, "Expected from the portal": real status

| Expected | Status |
|---|---|
| CORS allows the header and the origin | Done, with `X-App-Id`. |
| Operational activities only without `status` | Done. |
| `search` in PostgreSQL `websearch` syntax | **Done** (2026-12-16). All the words are required; `or` makes alternatives; `"a phrase"` is exact; `-word` excludes. Words are compared by their French stem (`chiffre` finds `chiffrement`). `cryptographie or chiffrement or "code secret"` works. `or` binds less tightly than the exclusion: `a or b -c` means `a`, or `b` without `c`. |
| `rich_text=html` | **Dropped, by decision: the API returns Markdown only.** The parameter is accepted and ignored; point 4 of `activities-api.md` and the `rich_text` argument in `client.ts` have to go. |

## Markdown returned by the API

Why not HTML: the texts start with `#` headings (every long description does), which would be `<h1>` in a page which has
its own `<h1>`; pre-rendered HTML cannot be re-levelled cleanly, it takes the global styles of the site without any
control, and it has to be injected as HTML. The site renders the Markdown itself, which also lets it shift the headings.

The subset (no HTML, no link, no image: the portal refuses them when the text is saved):

| Field | What it may contain |
|---|---|
| `long_description` | paragraphs, headings `#` to `###`, bullet and numbered lists, `**bold**`, `*italic*`, inline code and code blocks, quotations, horizontal rules, simple line breaks |
| comments (`addit_info.comments`) | paragraphs, lists, bold, italic and simple line breaks, **no heading** (a bold line plays the title, e.g. `**Matériel mis à disposition**`) |
| `short_description` | plain text |

Suggested rendering (the portal's own settings are CommonMark with raw HTML switched off):

- a CommonMark renderer which does not interpret raw HTML: `react-markdown` builds React elements, so nothing is injected
  with `dangerouslySetInnerHTML`;
- shift the headings by the level of the page: with the sheet's `<h1>` being the activity name, `#` becomes `<h2>`
  (or `<h3>`), `##` the next one, and so on; the content never goes deeper than 3 levels;
- a simple line break inside a paragraph is a space in CommonMark (`<br>` only with two trailing spaces, which the portal
  refuses): keep it so, to display the text as the portal does;
- the bullets and numbers of the lists must be restored if the site's CSS resets them.

## Other points for the site

- **Links to the portal**: `content/site.yml` (`gamesUrl`) and `content/resources.yml` point to
  `https://portail.terra-numerica.org/games`, a page which does not exist in the new portal. The applications now live
  on `https://apps.terra-numerica.org/<application>`. Legal and cookies pages (`/legal`, `/cookies`, used by
  `src/app/contact/page.tsx`) are not checked.
- **CSP** in `sws.toml` and `public/.htaccess`: the portal origin (API, illustrations).
- **Workflow "Check links"**: the portal addresses above will fail it until they are fixed or the domain is switched.
- **Test data**: the activities listed by the portal are real. `NEXT_PUBLIC_ACTIVITIES_API_URL=mock` keeps working for
  the development without a portal, and the mock must send the same fields (`id`, `see_also_links`, ...) and Markdown texts.
- **`activities-api.md`** to update from this document: the header and the identifier, `exclude_aliases`, the search
  syntax, the Markdown instead of `rich_text=html`.
